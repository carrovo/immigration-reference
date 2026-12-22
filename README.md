# 移民项目资料库

面向中国用户的中文移民项目资料库 / 客户参考站，用于公众号延伸阅读与客户分享。低维护、无数据库、无 CMS，内容为 Markdown/MDX，可静态导出部署至国内云或 CDN。

## 技术栈

- **Next.js 14** App Router + TypeScript + Tailwind CSS
- **内容**：MDX/Markdown 放在 `content/`，Git 版本管理
- **静态导出**：`output: 'export'`，无需 Node 运行时
- **站内搜索**：项目列表页与首页搜索框，基于本地数据筛选（无后端）

## 项目目录结构

```
immigration-reference/
├── app/
│   ├── layout.tsx          # 全局布局、导航、字体
│   ├── page.tsx            # 首页：国家入口、热门项目、搜索框
│   ├── globals.css
│   ├── projects/
│   │   ├── page.tsx        # 项目列表（国家/标签筛选 + 搜索）
│   │   ├── ProjectListClient.tsx
│   │   └── [slug]/
│   │       └── page.tsx    # 项目详情（MDX 渲染 + TOC + Disclaimer）
│   ├── faq/
│   │   └── page.tsx        # 常见问题（读取 content/faq.json）
│   └── assessment/
│       └── page.tsx        # 免费评估表单（提交用 mailto）
├── components/
│   ├── Callout.tsx         # 提示框（info/warning/danger/tip）
│   ├── Warning.tsx         # 注意框
│   ├── Checklist.tsx       # 材料清单 checklist
│   ├── ChecklistItem.tsx   # （与 Checklist 同文件）
│   ├── SourcesList.tsx     # 信息来源外链列表
│   ├── Disclaimer.tsx      # 免责声明
│   ├── TOC.tsx             # 目录（移动端可折叠）
│   ├── SearchBox.tsx       # 首页搜索框
│   └── mdx-components.tsx  # MDX 组件映射
├── content/
│   ├── projects/           # 项目 MDX
│   │   ├── us-eb1a.mdx
│   │   ├── us-eb2-niw.mdx
│   │   └── ca-express-entry.mdx
│   └── faq.json            # FAQ 数据
├── lib/
│   ├── content.ts          # 读取 projects、frontmatter、slug
│   ├── search.ts           # 构建搜索用摘要（可扩展）
│   ├── slugify.ts
│   └── rehype-heading-id.ts # MDX 标题 id，供 TOC 锚点
├── types/
│   └── project.ts
├── next.config.mjs         # output: 'export' + MDX
├── tailwind.config.ts
└── package.json
```

## 内容规范（MDX frontmatter）

每个项目 MDX 必须包含：

- **title**：项目名称
- **country**：国家（如 US、CA、AU）
- **programTags**：项目标签数组（如 EB1A、NIW、EE）
- **summary**：简短摘要
- **lastReviewed**：最后核对日期（建议 YYYY-MM-DD）
- **sources**：信息来源，格式 `[{ label: string, url: string }]`

详情页建议按以下模块组织正文（用 `##` 标题），便于自动生成目录：

- 项目简介、适合人群、核心门槛（表格）、申请流程、材料清单（Checklist）、常见误区/拒签点、FAQ

页面会自动在顶部展示 **lastReviewed**，底部展示 **Disclaimer** 与 **SourcesList**。

## 本地运行

```bash
# 安装依赖（任选其一）
pnpm install
# 或
npm install

# 开发
pnpm dev
# 或
npm run dev
```

浏览器打开 [http://localhost:3000](http://localhost:3000)。

## 静态构建与导出

```bash
pnpm build
# 或
npm run build
```

导出结果在 `out/` 目录，可将 `out/` 部署到任意静态托管或 CDN（如阿里云 OSS、腾讯云 COS、Vercel 等）。

## 路由一览

| 路径 | 说明 |
|------|------|
| `/` | 首页：国家入口、热门项目、搜索 |
| `/projects` | 项目列表，支持 ?country= & ?tag= & ?q= 筛选 |
| `/projects/[slug]` | 项目详情（MDX + TOC + 免责声明） |
| `/faq` | 常见问题（content/faq.json） |
| `/assessment` | 免费评估表单（mailto 提交） |

## 维护说明

- **新增项目**：在 `content/projects/` 下新增 `xxx.mdx`，按 frontmatter 与模块书写即可，构建后自动出现在列表与详情。
- **修改 FAQ**：编辑 `content/faq.json`。
- **不包含**：SEO 优化、RSS、sitemap、新闻站功能；如需可后续自行扩展。
