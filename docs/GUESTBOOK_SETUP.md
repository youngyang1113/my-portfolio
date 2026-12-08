# 留言板说明（Render API + GitHub 持久化）

联系页（`/contact`）的留言板不是纯前端组件，走的是这条链路：

```
浏览器表单 → POST /api/comments → Render 上的 Express 服务
          → GitHub Contents API（PAT）→ 追加 data/messages.json
```

对应代码：

- 前端：`src/components/GuestbookComments.jsx`、`src/config/guestbook.js`
- 服务端：`examples/guestbook-server/`（`server.js`、`storage.js`、`github.js`）

## 一、结论先说

- 服务不可用时**不再显示示例留言**，只显示「留言服务暂时连不上」和重试按钮，避免把假数据当成真实反馈。
- Render 免费实例会休眠，冷启动 30–60 秒，第一次打开留言列表很可能超时，这是正常现象。
- 接口有蜜罐字段和 IP 限流（10 分钟 5 条），仍建议不要把它当正式表单用；重要联系请走邮箱。

## 二、环境变量

服务端（Render → Environment）：

| 变量 | 说明 |
|------|------|
| `GITHUB_TOKEN` | 细粒度 PAT，仅授予目标仓库 Contents 读写 |
| `GITHUB_REPO` | `youngyang1113/my-portfolio` |
| `GITHUB_BRANCH` | 默认 `master` |
| `GITHUB_MESSAGES_PATH` | 默认 `data/messages.json` |
| `PORT` | Render 自动注入 |

前端（GitHub Actions 构建变量）：`VITE_GUESTBOOK_API_URL`，默认值已在 `src/config/guestbook.js` 里指向 Render 服务。

## 三、部署步骤

1. Render 新建 Web Service，根目录填 `examples/guestbook-server`
2. Build Command：`npm install`；Start Command：`npm start`
3. 填上面四个环境变量，部署后访问 `/api/health`，应返回 `{"ok":true,"storage":"github"}`
4. 回到 GitHub 仓库，确认 Actions 的构建变量里 `VITE_GUESTBOOK_API_URL` 指向该服务
5. 本地联调：`npm run dev` 会把 `/api/comments` 代理到 `http://localhost:3456`

## 四、排查

| 现象 | 原因 |
|------|------|
| 列表一直转圈后提示连不上 | Render 冷启动，或免费实例额度用尽 |
| 提交返回 503 | PAT 失效或没有 Contents 权限 |
| 提交返回 429 | 触发限流，等 10 分钟 |
| 提交成功但列表没变 | 仓库写入后 CDN 缓存，等几秒或强刷 |

## 五、备选方案

`src/components/GiscusComments.jsx` 里保留了 Giscus 组件（GitHub Discussions，需登录），目前没有挂到页面上。想换成它，只需在 `Contact.jsx` 里替换组件并在仓库设置里开启 Discussions。