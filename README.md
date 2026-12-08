# 杨渊博 · 个人主页

> 信息技术教师方向：教学实践、数据脚本与课堂工具。

线上地址：https://youngyang1113.github.io/my-portfolio/

## 站点定位

不是「全栈工程师作品集」，而是给教师招聘和教学合作看的个人主页：

- 首页交代身份（2027 届公费师范、信息技术教师方向）和两段最硬的实践
- 作品页按用途分：教学工具 / 前端实践，每个项目写清场景、角色和结果
- 关于页把「教学」和「技术」两条线分开讲，时间线与简历时间对齐
- 联系页以邮箱为主，留言板作为补充

## 功能

- 🌙 **深浅色**：默认跟随 `prefers-color-scheme`，手动切换后记住选择；首屏前用内联脚本定主题，无闪白
- 🌐 **中英切换**：文案集中在 `src/i18n/locales.js`，`<html lang>` 同步
- 📱 **响应式 + PWA**：可安装、离线可打开；Service Worker 对页面用 network-first，避免发版后看到旧页面
- 🧭 **SPA 路由**：GitHub Pages 上用 `404.html` 回退，`/about` 等子路径可直接打开或刷新
- 💬 **留言板**：前端 → Render API → GitHub Contents API 写入仓库；带蜜罐与 IP 限流，接口不可用时给出邮件兜底（不再显示假数据）
- ♿ **基础可访问性**：项目卡用真实链接、`prefers-reduced-motion` 降级、404 页面

## 技术栈

| 技术 | 用途 | 版本 |
|------|------|------|
| React | UI | 18.3 |
| Vite | 构建 | 6.x |
| React Router | 路由 | 6.28 |
| Tailwind CSS | 样式 | 3.4 |
| Framer Motion | 动效 | 11.x |
| React Icons | 图标 | 5.3 |

## 目录结构

```
my-portfolio/
├── public/
│   ├── icons/                  # 192 / 512 / apple-touch 图标
│   ├── personalpic.jpg         # 头像
│   ├── official-live-page.png  # 项目截图
│   ├── resume.pdf              # 简历
│   ├── wechatcode.jpg          # 微信二维码
│   ├── manifest.json           # PWA 清单（相对路径，换仓库名不用改）
│   ├── sitemap.xml
│   └── sw.js                   # Service Worker
├── src/
│   ├── components/             # Navbar、背景、滚动动画、错误边界、留言板
│   ├── config/                 # 留言板 API 地址
│   ├── context/                # 主题
│   ├── i18n/                   # 语言上下文与全部文案
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Projects.jsx        # 项目数据直接写在这个文件里
│   │   ├── About.jsx + About/  # 关于页拆分组件与 data.js
│   │   ├── Contact.jsx
│   │   └── NotFound.jsx
│   ├── utils/vitals.js         # Web Vitals（仅开发环境打印）
│   ├── App.jsx
│   └── main.jsx
├── examples/guestbook-server/  # 留言 API（Render 部署）
├── docs/GUESTBOOK_SETUP.md     # 留言板部署说明
├── .github/workflows/          # 部署工作流
└── index.html
```

## 本地运行

需要 Node.js ≥ 18。

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 产物在 dist/
npm run preview
```

开发服务器把 `/api/comments` 代理到 `http://localhost:3456`，本地要测留言板就先起 `examples/guestbook-server`：

```bash
cd examples/guestbook-server && npm install && npm start
```

## 部署

推送到 `main` / `master` 触发 `.github/workflows/deploy-github-pages.yml`：算子路径 → `npm ci` → 构建（注入 `VITE_*`）→ 复制 `dist/index.html` 为 `dist/404.html` → 发布。

- 仓库 Settings → Pages → Source 选 **GitHub Actions**
- `deploy.yml` 已停用（仅保留手动触发），两个工作流同时监听 push 会互相取消
- 构建变量：`VITE_GUESTBOOK_API_URL`、`VITE_GISCUS_*`（后者对应未启用的 Giscus 组件，可忽略）

已知限制：GitHub Pages 的 404 回退始终返回 HTTP 404 状态码，子页面能被浏览器打开但搜索引擎不收录。要彻底解决，换 Cloudflare Pages / Netlify（支持 SPA rewrite），或上自定义域名。

## 改内容的地方

| 想改什么 | 改哪里 |
|----------|--------|
| 首页文案、导航、留言板提示 | `src/i18n/locales.js` |
| 关于页经历、技能、时间线 | `src/pages/About/data.js` |
| 项目列表 | `src/pages/Projects.jsx` 里的 `projects` 数组 |
| 联系方式 | `src/pages/Contact.jsx` 的 `channels` |
| 简历 / 头像 / 二维码 | 替换 `public/` 下同名文件 |
| 主题色 | `src/index.css` 与 `tailwind.config.js` |

## License

MIT，见 [LICENSE](./LICENSE)。

## 作者

**杨渊博**

- 邮箱：yyb1113@outlook.com
- GitHub：[@youngyang1113](https://github.com/youngyang1113)