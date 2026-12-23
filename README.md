# 佳鼎出国咨询网站

面向中国用户的中文移民项目资料库 / 客户参考站，用于公众号延伸阅读与客户分享。低维护、无数据库、无 CMS，内容为 Markdown/MDX，可静态导出部署至国内云或 CDN。

## 当前界面与占位内容

界面采用大留白、系统字体与大标题，以公司 Logo 的靛蓝和暖橙为主题，配合浅色服务与项目卡片。首页包含项目入口、规划步骤、公司介绍、案例占位与资料搜索；导航适配手机屏幕，支持键盘操作与减少动态效果的系统偏好。

- **品牌、公司介绍、案例占位、收件邮箱**：统一编辑 `content/site.ts`。品牌为「佳鼎出国咨询」，公司介绍、主营方向与联系方式根据用户提供的公众号截图及中美团队背景整理；客户案例继续占位。
- **联系我们**：`/contact` 展示顾问微信、公司公众号与 `kunming@visamall.com.cn`。Logo 与二维码用 SVG 视窗展示用户提供的未拉伸联系卡中的对应区域，原始像素文件未经重绘；访客也可打开完整截图保存识别。源图为 `public/images/jiading-contact-original.png`。更换原图时需同步调整 `components/ContactChannels.tsx` 和 `components/BrandMark.tsx` 的视窗。
- **内容来源**：公司与服务文案依据公众号截图概括，未将截图中的审批资质、团队人数、经验年限或客户数量转写为已核验结论。
- **字体**：使用系统字体，无需在开发或构建时下载 Google Fonts。
- **项目资料**：仍从 `content/projects/` 读取。国家代码与中文名称均可搜索；表格支持 GFM。现有 10 篇概览覆盖美国 EB-1A、NIW、EB-5，加拿大 EE、PNP，澳大利亚 189、新西兰 SMC、英国 Global Talent、香港高才通与希腊投资居留；内容按官方来源整理，标注核对日期。
- **规划准备**：表单仅在当前页面生成可保存的文本摘要，不会发送或存入服务器。未设置 `contactEmail` 时不会显示发送入口；设置后可打开有真实收件地址的邮件草稿，由访客自行发送。打开草稿不等于提交成功。
- **外观**：当前统一使用浅色主题，不随系统自动切换深色。

## 验证

```bash
npm ci
npm run lint
npm run build
```

`npm run build` 会同时检查 TypeScript，并静态导出所有页面到 `out/`。

开发预览缓存使用 `.next-dev/`，生产构建使用 `.next/`，因此运行构建不会覆盖正在运行的预览服务的 CSS 和脚本。修改 Next.js 配置后需要重启开发服务。

依赖已升级至 Next.js 15、React 19 与 next-mdx-remote 6。`package.json` 的覆盖规则将 PostCSS 统一到修复版本，并修复旧版 ESLint 引入的 brace-expansion；升级这些依赖时应同步复查覆盖规则。可运行 `npm audit` 复查安全报告。ESLint 8 仍可能显示停止维护提示。

## 技术栈

- **Next.js 15** App Router + TypeScript + Tailwind CSS
- **内容**：MDX/Markdown 放在 `content/`，Git 版本管理
- **静态导出**：`output: 'export'`，无需 Node 运行时
- **站内搜索**：项目列表页与首页搜索框，基于本地数据筛选（无后端）

## 项目目录结构

```
immigration-reference/
├── app/
│   ├── layout.tsx          # 全局布局、导航、系统字体
│   ├── page.tsx            # 首页：项目入口、规划步骤、公司与案例占位、搜索
│   ├── globals.css
│   ├── projects/
│   │   ├── page.tsx        # 项目列表（国家/标签筛选 + 搜索）
│   │   ├── ProjectListClient.tsx
│   │   └── [slug]/
│   │       └── page.tsx    # 项目详情（MDX 渲染 + TOC + Disclaimer）
│   ├── faq/
│   │   └── page.tsx        # 常见问题（读取 content/faq.json）
│   └── assessment/
│       └── page.tsx        # 规划准备（本地生成摘要，可配置邮件草稿入口）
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
| `/` | 首页：项目入口、规划步骤、公司与案例占位、搜索 |
| `/contact` | 微信、邮箱、公众号与昆明联系地址 |
| `/projects` | 项目列表，支持 ?country= & ?tag= & ?q= 筛选 |
| `/projects/[slug]` | 项目详情（MDX + TOC + 免责声明） |
| `/faq` | 常见问题（content/faq.json） |
| `/assessment` | 规划准备：本地生成并保存咨询摘要 |

## 维护说明

- **新增项目**：在 `content/projects/` 下新增 `xxx.mdx`，按 frontmatter 与模块书写即可，构建后自动出现在列表与详情。
- **修改 FAQ**：编辑 `content/faq.json`。
- **更换品牌与公司资料**：编辑 `content/site.ts`。
- **样式**：全局视觉样式位于 `app/globals.css`。
- **不包含**：SEO 优化、RSS、sitemap、新闻站功能；如需可后续自行扩展。

## 内容维护与来源

本轮项目内容核对日期为 2026-12-22，政策事实以各篇 frontmatter 中的官方来源为依据。亨瑞与外联官网仅参考栏目及信息组织方式，不作为办理条件的依据。

- 美国：USCIS 项目页、政策手册与 I-140 递交说明。
- 加拿大：IRCC Express Entry、PNP 项目页。
- 澳大利亚：内政部 189 Points-tested stream。
- 新西兰：移民局 SMC 项目页，注意区分当前各路径。
- 英国：GOV.UK Global Talent；香港：入境事务处 TTPS。
- 希腊：移民与庇护部投资居留及规则说明；概览不使用统一购房门槛宣传。

公司介绍的「连接中美」与在美生活视角来自用户确认的团队背景，不表示已确认美国实体分支机构、办公地址或执业资格。案例仍为明确占位。

## 项目展示与配图

- 项目列表 `/projects`：目的地图片卡片、申请方向分段筛选、实时搜索与图文项目卡；国家、方向、已提交搜索条件保存在 URL，兼容原 `country`、`tag`、`q` 参数。
- 详情页：目的地封面、项目概览、分区内容、步骤卡片、可横向滚动的要求表格、目录、官方来源及相关项目。政策正文没有因视觉改版而改写。
- 展示信息与目的地图：`lib/project-presentation.ts`。新增 MDX 仍会自动进入列表，新增国家会使用默认风景封面，建议同时补充对应展示信息及图片。
- 页面样式：`app/projects/projects.css`，由项目路由布局加载。
- 配图为内置 imagegen 生成的目的地氛围示意，非办公室、客户或投资项目实景，页面已标注。WebP 资产及完整提示词记录位于 `public/images/destinations/`；所有素材随静态导出部署，不依赖第三方图片服务。

## 主页图文布局

- `app/home.css` 的样式以 `.home-page` 或主页专用类限定，包含家庭生活首屏、六项图文服务、目的地入口、热门项目图片卡和公司介绍配图；保留蓝橙品牌色与移动端布局。
- 新增家庭、孩子教育及职业交流三张人文配图，使用内置 imagegen 生成。压缩后的 WebP 位于 `public/images/lifestyle/`，完整提示词与素材说明见同目录的 `README.md`；首屏图片优先加载，其余按需加载。
- 图片为氛围示意，页面已注明不代表真实客户、团队或案例。案例仍为明确占位。
- 首屏 `components/DestinationCarousel.tsx` 复用七个目的地图，每 5 秒轮换，图片链接到对应 `country` 筛选并通过 `#project-results` 直接定位到项目结果区域；支持目的地按钮、前后切换和暂停，悬停、键盘聚焦、页面隐藏及减少动态效果偏好下停止自动播放。六项服务使用六张独立图片，技术研发补图及提示词见人文素材目录。

## 移民服务与签证专区

- 首页六项主服务分别为技术移民 `/services/skilled`、人才移民 `/services/talent`、雇主担保 `/services/employer-sponsored`、投资移民 `/services/investment`、家庭团聚 `/services/family`、签证服务 `/services/visas`。`primaryServices` 控制首页排序和其他服务导航。
- 签证服务页集中连接学生、工作和旅游三个详情页。原 `/services/skilled-talent` 与三个签证详情 URL 继续保留；共预生成十个静态服务页，旧咨询参数仍可识别。
- 服务名称与摘要在 `content/site.ts`，详细文案、配图和相关项目分组在 `content/services.ts`。技术与人才项目分别呈现；雇主担保服务页通过图片卡片进入美国 EB-3、加拿大 AIP、澳大利亚 186 Direct Entry 的站内详情，官方来源在详情底部保留，不作职位或雇主匹配承诺。
- 页面样式位于 `app/services/services.css`，沿用蓝橙配色、圆角卡片及响应式图文布局。复用现有示意配图，没有添加真实案例或效果承诺。
- 咨询链接 `/contact?service=<slug>` 通过 `ServiceContactContext` 显示所选服务及返回入口，邮件草稿自动带入服务主题和背景填写提示；未选择服务或参数无效时显示普通联系页。邮件仍需用户在自己的邮件应用中编辑、确认后发送。

## 雇主相关项目资料

- 新增 `content/projects/us-eb3.mdx`、`ca-atlantic-aip.mdx`、`au-employer-186.mdx`，共 13 个项目。新增 `type=employer` 筛选，兼容与国家、搜索条件组合。
- EB-3 依据 USCIS 类别说明、劳工证政策与美国劳工部资料；AIP 依据 IRCC 的资格、工作邀请、安家计划、省背书和联邦申请页面；186 聚焦内政部 Direct Entry 类别，其他类别不套用同一条件。资料核对日期按本地时间记录为 2026-12-22，费用、排期与办理时间不作固定承诺。
- `destinationFor(country, projectSlug)` 支持按项目选择图片；AIP 使用专门生成的哈利法克斯港示意图 `public/images/destinations/atlantic-canada.webp`，列表、服务卡、详情与相关推荐共用，不使用温哥华风景代指大西洋地区。
