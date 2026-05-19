# 观颐（Guan Yi）

融合传统中医理念与现代前端设计的节气养生 Web 应用，提供经络交互、本草百科、经典方剂、智能药箱、膳食工坊等模块。**业务数据以 Supabase（PostgreSQL + Auth）为后端**；请求失败、表为空或未配置环境变量时，自动回退到内置示例数据或浏览器本地存储，保证界面可演示、可离线浏览。

> 一句话定位（摘自 `metadata.json`）：融合传统中医智慧与现代设计，围绕节气与日常养护提供可探索的内容与工具。

---

## 架构概览

前端为 **Vite 单页应用（SPA）**，通过 `@supabase/supabase-js` 使用 **anon 公钥**直连 Supabase。数据访问集中在 `src/lib/supabaseClient.ts`（客户端与启动校验）与 `src/data/`（领域查询与用户行为）；登录态由 `src/contexts/AuthContext.tsx` 订阅 `onAuthStateChange` 并向下传递。页面组件主要负责展示与交互。

```mermaid
flowchart LR
  subgraph client [Browser SPA]
    React[React Router Pages]
    DataLayer[src/data]
    React --> DataLayer
  end
  subgraph supa [Supabase]
    Auth[Auth Session]
    DB[(PostgreSQL)]
  end
  DataLayer -->|supabase-js| Auth
  DataLayer -->|select upsert delete| DB
```

**Row Level Security（RLS）**：生产环境务必在 Supabase 控制台为各表配置策略；若策略过严或缺失导致查询/写入失败，应用会静默使用 **fallback 数据**或 **localStorage**，表现为「能用但不落库」。

---

## 功能模块构成

底部主导航为：时令、探索、实践、消息、我的。其余能力通过首页入口或路由直达。

| 路由 | 模块 | 数据说明 |
|------|------|----------|
| `/` | 时令首页 | 节气卡片、模块入口等为**页面内静态示例** |
| `/discovery` | 探索 | **静态示例**（搜索、历史、热门分类等） |
| `/practice` | 养生实践 | 任务列表来自 Supabase `practice_tasks`；打卡状态本地持久化，**登录用户**同步至 `practice_logs` |
| `/messages` | 消息中心 | 列表来自 `messages`，失败则用内置示例 |
| `/profile` | 个人中心 | 收藏数、实践热力等：`favorites` + `practice_logs`（未登录时仅本地） |
| `/meridian` | 经络交互 | **静态演示** |
| `/encyclopedia` | 本草百科 | 列表来自 `herbs` |
| `/herb-detail?id=…` | 本草详情 | 按 `id`（uuid）或 `slug` 拉取 `herbs`；收藏：`favorites`（未登录仅本地） |
| `/formula` | 经典方剂 | **静态演示** |
| `/medicine-box` | 智能药箱 | 列表来自 `medicine_items` |
| `/recipes` | 膳食工坊 | 列表来自 `recipes` |
| `/login` | 登录 / 注册 | Supabase Auth 邮箱密码；登录后收藏与打卡可同步云端 |

---

## 技术路线

| 层级 | 选型 |
|------|------|
| 运行时 | React 19 |
| 构建 | Vite 6、TypeScript 5 |
| 路由 | React Router 7 |
| 样式 | Tailwind CSS 4（`@tailwindcss/vite`） |
| 动效 | Motion（路由切换 `AnimatePresence` + `motion`） |
| 图标 | Lucide React |
| 工具类合并 | `clsx` + `tailwind-merge`（`src/lib/utils.ts`） |
| 后端 / 数据 | **Supabase**：PostgreSQL、Auth、前端 `anon` Key |

说明：`package.json` 中的 **express** 与 **dotenv** 当前**未被应用代码引用**，仓库内也无 Node 服务端入口；若不需要可自行从依赖中移除，避免误以为本项目包含自建 HTTP API。  
**Kimi（`KIMI_API_KEY`）** 仅在 `.env.example` 中预留，**业务代码未接入**；若接入 AI，建议通过 Edge Functions 或独立服务端代理，勿将密钥暴露到前端。

---

## UI 风格

- **气质**：国风叙事 + **纸本 / 卷轴**质感，强调可读性与留白。
- **色彩**：`src/index.css` 的 `@theme` 采用偏 Material 的语义色——主色森绿（`primary`）、辅助印章红（`secondary`）、中性表面与描边色阶。
- **字体**：正文 **Noto Serif SC**，界面拉丁辅助 **Public Sans**，大标题可选用 **马善政**（`Ma Shan Zheng`）。
- **质感**：全屏浅底 + 细密点阵纸纹；容器可使用 `parchment-texture`；节气标题可用 `vertical-text` 竖排；装饰性印章风格见 `red-seal` 等工具类。
- **动效**：页面切换为轻量横向淡入淡出，避免喧宾夺主。

---

## 环境变量

复制 `.env.example` 为 `.env` 或 `.env.local`（以本地习惯为准），至少配置：

| 变量 | 说明 |
|------|------|
| `VITE_SUPABASE_URL` | Supabase 项目 URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase **anon public** key（仅前端可见，配合 RLS） |

可选 / 预留：

| 变量 | 说明 |
|------|------|
| `KIMI_API_KEY` | Kimi API，建议仅服务端使用 |
| `APP_URL` | 应用对外地址，用于回调或自引用 |

启动时若缺少 Supabase 变量，控制台会输出警告（`assertSupabaseEnv`），应用仍可使用 fallback 数据运行。

---

## SQL 迁移（建表 + RLS）

仓库已提供迁移文件，可直接在 **Supabase SQL Editor** 中整段执行，或使用 [Supabase CLI](https://supabase.com/docs/guides/cli) 推送：

- [`supabase/migrations/20260407120000_guanyi_core.sql`](supabase/migrations/20260407120000_guanyi_core.sql)
- [`supabase/seed.sql`](supabase/seed.sql) — 示例行（`WHERE NOT EXISTS` 防重复），建表后在 SQL Editor 执行一次即可在列表/详情中看到云端数据。

内容包含：上述 7 张表、`favorites` / `practice_logs` 与 `auth.users` 外键、以及 **RLS**（内容表对 `anon`/`authenticated` 只读；用户表仅本人可读写）。  
**若同一项目已手动建过同名策略**，再次执行可能报策略已存在，需先在控制台删除旧策略或改为增量迁移。

列表页在请求失败或表为空时仍会展示**内置示例**，并在界面顶部用 **`DataStatusBanner`** 区分「加载失败」与「暂无云端数据」。已配置 Supabase 但未登录时，**`LocalOnlyHint`** 在实践、本草详情、个人中心提示收藏/打卡仅本机。

---

## Supabase 数据表约定

以下为 `src/data` 中**已引用**的表名；列名需与代码映射兼容（部分列支持多种别名）。

### 只读 / 列表类

**`herbs`** — 本草列表  

- 映射：`id` 或 `slug`；`name`；`latin_name` 或 `latin`；`tag` 或 `effect` 或 `category`；`image_url` 或 `img`。

**`recipes`** — 食谱  

- 映射：`id` 或 `slug`；`name` 或 `title`；`tag` 或 `category`；`image_url` 或 `img`。

**`messages`** — 消息  

- 映射：`id`；`type`（宜为 `养生提醒` | `系统通知` | `社区互动`）；`title` 或 `type`；`time_label` 或 `time`；`content` 或 `description`。

**`practice_tasks`** — 实践任务  

- 映射：`id`；`period`（`morning` | `noon` | `evening`）；`title`；可选 `subtitle`。

**`medicine_items`** — 药箱条目  

- 映射：`id`；`name`；`spec` 或 `specification`；`tag` 或 `effect`；`category`。

### 用户相关（依赖登录用户 `user_id`）

**`favorites`** — 收藏  

- 写入字段：`user_id`、`entity_type`、`entity_id`、`title`。  
- **唯一约束**（与 upsert 一致）：`user_id, entity_type, entity_id`。

**`practice_logs`** — 实践打卡日志  

- 写入字段：`user_id`、`task_id`、`task_title`、`done`、`log_date`（`YYYY-MM-DD`）。  
- **唯一约束**：`user_id, task_id, log_date`。

---

## 页面路由一览

| 路径 | 说明 |
|------|------|
| `/` | 时令首页 |
| `/discovery` | 探索 |
| `/practice` | 养生实践 |
| `/messages` | 消息中心 |
| `/profile` | 个人中心 |
| `/meridian` | 经络交互 |
| `/encyclopedia` | 本草百科 |
| `/herb-detail` | 本草详情（查询参数 `id`：记录 id 或 slug） |
| `/formula` | 经典方剂 |
| `/medicine-box` | 智能药箱 |
| `/recipes` | 膳食工坊 |
| `/login` | 登录 / 注册 |

---

## 目录结构

```text
.
├─ .github/workflows/      # CI（lint + build）
├─ supabase/migrations/      # PostgreSQL 建表与 RLS
├─ supabase/seed.sql         # 可选示例数据
├─ src/
│  ├─ components/          # 布局、数据状态条等
│  ├─ contexts/            # Auth 会话（Supabase）
│  ├─ data/                # 内容拉取与用户行为（content / userActions）
│  ├─ lib/                 # supabaseClient、工具函数
│  ├─ pages/               # 各页面
│  ├─ App.tsx              # 路由与全局容器
│  ├─ constants.ts         # 导航与首页模块入口
│  ├─ index.css            # 全局主题与工具类
│  └─ main.tsx             # 入口
├─ index.html
├─ vite.config.ts
├─ tsconfig.json
├─ metadata.json
├─ .env.example
└─ package.json
```

---

## 本地运行

### 环境要求

- Node.js 18+（建议 LTS）
- npm 9+

### 安装与启动

```bash
npm install
```

配置环境变量后：

```bash
npm run dev
```

默认开发地址：`http://localhost:3000`（见 `package.json` 中 `vite --port=3000`）。

### 常用脚本

| 命令 | 说明 |
|------|------|
| `npm run dev` | 开发服务器 |
| `npm run build` | 生产构建（输出 `dist/`） |
| `npm run preview` | 预览构建产物 |
| `npm run lint` | TypeScript 检查（`tsc --noEmit`） |
| `npm run clean` | 删除 `dist/`（Unix 风格 `rm -rf`；在 Windows 若失败可手动删目录或改用 `rimraf`） |

---

## 开发与迭代路线（精简）

1. **数据与 RLS**：在 Supabase 执行迁移与可选 `seed.sql`；仓库已提供 **RLS 模板** 与列表/详情的 **错误与 fallback 提示**（`DataStatusBanner`）。下一步：按业务补索引、审计日志。
2. **认证与体验**：已实现 **登录/注册**（`/login`）、**`LocalOnlyHint`**（未登录 + 已配置云端时的同步说明）。下一步：邮箱验证文案、找回密码。
3. **内容扩展**：本草详情已支持 **`?id=`** 与百科跳转；首页/探索/经络/方剂仍为静态示意。下一步：节气与内容表化、React Query 缓存（可选）。
4. **AI 与安全**：Kimi 等仍建议经 Edge/服务端；前端勿暴露 `KIMI_API_KEY`。
5. **质量与发布**：已加 **`npm run clean`**（`rimraf`，跨平台）与 **GitHub Actions** [`.github/workflows/ci.yml`](.github/workflows/ci.yml)（`lint` + `build`）。下一步：单元测试、预览环境变量。

---

## 许可证

项目源码标注 **Apache-2.0**（见文件头 SPDX）。若对外分发，请补齐根目录 `LICENSE` 与版权声明。
