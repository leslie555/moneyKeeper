# MoneyKeeper — 记账本

全栈记账本应用，基于 TanStack Router + React + Express + Prisma + PostgreSQL。

## 技术栈

| 层 | 技术 |
|---|---|
| 前端框架 | Vite + React 19 + TypeScript |
| 路由 | @tanstack/react-router (文件路由) |
| 数据获取 | @tanstack/react-query |
| 样式 | Tailwind CSS v4 |
| 后端 | Express 5 + TypeScript |
| ORM | Prisma |
| 数据库 | PostgreSQL |
| 认证 | JWT (手写) |
| API 文档 | Swagger (swagger-jsdoc + swagger-ui-express) |
| 验证 | Zod |
| 包管理 | pnpm (monorepo) |

## 项目结构

```
moneykeeper/
├── apps/
│   ├── api/                 # 后端 Express 服务
│   │   ├── prisma/          # Prisma schema & migrations
│   │   └── src/
│   │       ├── controllers/ # 请求处理
│   │       ├── services/    # 业务逻辑
│   │       ├── repositories/# 数据访问
│   │       ├── middlewares/  # 中间件 (auth, validation, error)
│   │       ├── routes/      # 路由定义 + Swagger 注解
│   │       ├── validators/  # Zod 验证 schema
│   │       └── utils/       # 工具函数
│   └── web/                 # 前端应用
│       └── src/
│           ├── routes/      # 文件路由页面
│           ├── components/  # 可复用组件
│           ├── lib/         # API client, auth, hooks
│           └── styles/      # 全局样式
├── designs/                 # UI 设计原型
│   └── moneykeeper/         # baoyu-design 交互原型
├── package.json
└── pnpm-workspace.yaml
```

## 快速开始

### 1. 环境准备

需要安装：
- Node.js >= 18
- pnpm >= 8
- PostgreSQL (本地或 Docker)

### 2. 配置数据库

```bash
# 复制环境变量文件
cp apps/api/.env.example apps/api/.env

# 编辑 .env 文件，设置你的 PostgreSQL 连接字符串
# DATABASE_URL="postgresql://postgres:postgres@localhost:5432/moneykeeper?schema=public"
```

### 3. 安装依赖

```bash
pnpm install
```

### 4. 初始化数据库

```bash
cd apps/api
npx prisma migrate dev --name init
cd ../..
```

### 5. 启动开发服务器

```bash
pnpm dev
```

- 后端 API: http://localhost:3000
- Swagger 文档: http://localhost:3000/api-docs
- 前端: http://localhost:5173

## API 接口

| 方法 | 路径 | 说明 | 认证 |
|------|------|------|------|
| POST | /api/auth/register | 注册 | 否 |
| POST | /api/auth/login | 登录 | 否 |
| GET | /api/auth/me | 获取当前用户 | 是 |
| POST | /api/transactions | 添加记录 | 是 |
| GET | /api/transactions | 获取列表(分页) | 是 |
| PUT | /api/transactions/:id | 修改记录 | 是 |
| DELETE | /api/transactions/:id | 删除记录 | 是 |

## 测试步骤

1. 访问 http://localhost:5173，自动跳转到登录页
2. 点击"立即注册"，创建新账号
3. 登录后进入记账本页面
4. 点击"记一笔"，选择收入/支出，填写金额、分类、日期
5. 查看列表，可筛选收入/支出
6. 点击记录右侧的 ··· 可编辑或删除
7. 访问 http://localhost:3000/api-docs 查看完整 API 文档
