import express from 'express'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'
import { appendMessage, getStorageMode, readMessages } from './storage.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PORT = process.env.PORT || 3456

const app = express()
app.use(cors())
app.use(express.json({ limit: '32kb' }))
app.use(express.static(path.join(__dirname, 'public')))

/* 简单限流：同一 IP 10 分钟内最多 5 条，防止有人刷留言写爆仓库。
 * 单实例内存足够用；多实例部署需换成 Redis 之类的共享存储。
 */
const RATE_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT = 5
const hits = new Map()

function isRateLimited(ip) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((time) => now - time < RATE_WINDOW_MS)
  if (recent.length >= RATE_LIMIT) {
    hits.set(ip, recent)
    return true
  }
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((time) => now - time > RATE_WINDOW_MS)) hits.delete(key)
    }
  }
  return false
}

function validateEntry(body) {
  const name = String(body?.name || '').trim()
  const message = String(body?.message || '').trim()

  if (!name || name.length > 40) {
    return { error: '请填写有效昵称（1–40 字）' }
  }
  if (!message || message.length > 2000) {
    return { error: '请填写留言内容（不超过 2000 字）' }
  }

  return {
    entry: {
      id: crypto.randomUUID(),
      name,
      message,
      createdAt: new Date().toISOString(),
    },
  }
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    storage: getStorageMode(),
  })
})

/** GET /api/comments — 最新在前（数据来自 GitHub data/messages.json 或本地文件） */
app.get('/api/comments', async (_req, res) => {
  try {
    const list = await readMessages()
    list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    res.json(list)
  } catch (err) {
    console.error('GET /api/comments', err)
    res.status(500).json({ error: '加载留言失败' })
  }
})

/** POST /api/comments — 写入 GitHub 仓库 messages.json */
app.post('/api/comments', async (req, res) => {
  // 蜜罐字段：正常用户看不到也不会填，填了基本是机器人
  if (String(req.body?.website || '').trim()) {
    return res.status(201).json({ id: 'ignored', name: '', message: '', createdAt: new Date().toISOString() })
  }

  if (isRateLimited(req.ip)) {
    return res.status(429).json({ error: '留言太频繁了，请 10 分钟后再试' })
  }

  const validated = validateEntry(req.body)
  if (validated.error) {
    return res.status(400).json({ error: validated.error })
  }

  try {
    const entry = await appendMessage(validated.entry)
    res.status(201).json(entry)
  } catch (err) {
    console.error('POST /api/comments', err)
    const status = err.status === 401 || err.status === 403 ? 503 : 500
    res.status(status).json({
      error:
        status === 503
          ? '留言服务未正确配置 GitHub 权限，请联系站点管理员'
          : '保存留言失败，请稍后再试',
    })
  }
})

app.listen(PORT, () => {
  console.log(`Guestbook API: http://localhost:${PORT}`)
  console.log(`Storage mode:    ${getStorageMode()}`)
  console.log(`Demo page:       http://localhost:${PORT}/`)
})
