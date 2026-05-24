# react-admin

基于 React 19 + TypeScript + Vite 8 的中后台管理前端，集成 Ant Design 6、React Router 7、Tailwind CSS 4、ECharts 与自研 TipTap 富文本编辑器，提供仪表盘、CMS、系统设置、日志等常见后台能力。

## 功能概览

| 模块 | 说明 |
| --- | --- |
| 分析页 | 数据看板与图表展示 |
| CMS 管理 | 内容、分类、标签、评论、媒体库、SEO |
| 系统设置 | 用户、菜单、角色、部门、字典、通知公告 |
| 日志管理 | 登录日志、操作日志 |
| 个人中心 | 个人资料与设置 |
| 富文本 | TipTap 编辑器示例与工具页 |

路由与侧边栏菜单由各业务模块下的 `routes.tsx` 统一注册，支持权限码、抽屉预览、页面级 `beforeEnter` 数据预加载等能力。

## 技术栈

- **框架**：React 19、React Router 7
- **构建**：Vite 8、TypeScript 6
- **UI**：Ant Design 6、Tailwind CSS 4
- **图表**：ECharts 5
- **编辑器**：TipTap 3
- **代码规范**：ESLint 10、Prettier 3

## 环境要求

- Node.js **18+**（推荐 20 LTS）
- npm（项目使用 `package-lock.json` 锁定依赖）

## 快速开始

### 安装依赖

```bash
npm install
```

### 配置环境变量

复制示例文件并按需修改：

```bash
cp .env.example .env
```

| 变量 | 说明 |
| --- | --- |
| `VITE_TITLE` | 站点标题，构建时注入为全局常量 `TITLE` |
| `VITE_DESCRIPTION` | 站点描述，注入为 `DESCRIPTION` |
| `VITE_API_URL` | 后端 API 根地址，注入为 `API_URL` |

### 启动开发服务

```bash
npm run dev
```

默认在 [http://localhost:3000](http://localhost:3000) 启动，并自动打开浏览器。

### 生产构建与预览

```bash
# 构建产物输出至 dist/
npm run build

# 本地预览构建结果
npm run preview
```

## 常用脚本

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 生产环境构建 |
| `npm run preview` | 预览构建产物 |
| `npm run lint` | 运行 ESLint 检查 |
| `npm run format` | 使用 Prettier 格式化代码 |
| `npm run format:check` | 检查代码格式是否符合 Prettier 规范 |

## 目录结构

```
react-admin/
├── build/                 # 构建相关配置（模块注入、分包策略）
├── public/                # 静态资源
├── src/
│   ├── base/              # 布局与基础页面（登录、首页、菜单、权限等）
│   ├── common/            # 公共 API、Hooks、工具函数（可通过全局 `$` 引用）
│   ├── components/        # 通用组件（表格、图表、编辑器、弹窗等）
│   ├── layouts/           # 布局组件
│   ├── pages/             # 业务页面，按模块划分
│   │   └── **/routes.tsx  # 模块路由配置（自动聚合）
│   ├── router/            # 路由入口与懒加载、抽屉等逻辑
│   ├── store/             # 状态管理
│   ├── theme/             # 主题配置
│   └── types/             # 全局类型声明
├── .env.example           # 环境变量示例
├── .env                   # 本地环境变量（从 .env.example 复制，勿提交敏感信息）
├── vite.config.ts         # Vite 配置
└── package.json
```

## 路由约定

1. 在 `src/pages/<模块>/routes.tsx` 中导出 `RouterConfig[]` 数组。
2. `route-config.ts` 通过 `import.meta.glob` 自动收集所有 `routes.tsx`，供菜单与 `react-router` 共用。
3. 路由字段说明：
   - `name` / `path` / `title`：路由标识、路径与菜单标题
   - `component`：懒加载页面组件 `() => import('...')`
   - `meta.permissions`：权限码
   - `meta.hideMenu` / `hideBreadcrumb` / `hideAside`：控制菜单与布局展示
   - `drawer`：支持以抽屉形式预览子页面

新增业务模块时，只需新增 `pages/<name>/` 目录及对应的 `routes.tsx`，无需手动修改路由入口。

## 开发说明

### 路径别名

`@` 指向 `src/`，在 `vite.config.ts` 与 `tsconfig` 中已配置。

### 全局 `$` 注入

开发环境下，`src/common` 下的导出会通过 Rollup inject 注入为全局 `$`，可直接使用而无需重复 import。生产构建通过 Rolldown `transform.inject` 实现相同效果。

### API 请求

接口封装位于 `src/common/api/`，请求基地址使用构建时注入的 `API_URL`。请确保后端服务可访问且已处理跨域（开发环境可在 Vite `server.proxy` 中配置代理）。

### 构建优化

- 按依赖分包（`build/vendor-chunks.ts`）
- 生产构建移除 `console` 与 `debugger`
- 输出 gzip / brotli 压缩资源

## 浏览器支持

现代浏览器（Chrome、Edge、Firefox、Safari 最新两个主版本）。不支持 IE。

## License

Private（`package.json` 中 `"private": true`）。
