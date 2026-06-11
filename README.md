# MoneyKeeper — 记账本

全栈记账本应用，基于 TanStack Router + React + Express + Prisma + PostgreSQL。

## 技术栈

| 层 | 技术 |
|---|---|
| 前端框架 | Vite + React 19 + TypeScript 6 |
| 路由 | @tanstack/react-router (文件路由) |
| 数据获取 | @tanstack/react-query |
| 样式 | Tailwind CSS v4 |
| 后端 | Express 5 + TypeScript 6 |
| ORM | Prisma |
| 数据库 | PostgreSQL 17 (Docker) |
| 认证 | JWT |
| API 文档 | Swagger |
| 验证 | Zod |
| Lint / 格式化 | Biome |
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
│           ├── lib/         # API client, auth, hooks
│           └── styles/      # 全局样式
├── designs/                 # UI 设计原型
│   └── moneykeeper/         # 交互式原型 (http://localhost:4311/...)
├── docker-compose.yml       # PostgreSQL 容器
├── biome.json               # Lint / 格式化配置
├── package.json
└── pnpm-workspace.yaml
```

## 快速开始

### 1. 前置依赖

| 工具 | 最低版本 | 检查命令 |
|---|---|---|
| Node.js | >= 18 | `node -v` |
| pnpm | >= 8 | `pnpm -v` |
| Docker | 任意 | `docker -v` |

### 2. 安装依赖

```bash
pnpm install
```

### 3. 启动 PostgreSQL（Docker）

```bash
# 拉取镜像并启动容器（后台运行）
docker compose up -d

# 验证容器运行状态
docker ps --filter name=moneykeeper-db
```

> 执行后 PostgreSQL 运行在 `localhost:5432`，用户名/密码/数据库名均为默认值。
> 数据存储在 Docker volume `pgdata` 中，删除容器不会丢失数据。

**常用容器管理命令：**

```bash
# 停止数据库
docker compose stop

# 重启数据库
docker compose restart

# 停止并删除容器（数据 volume 保留）
docker compose down

# 停止并删除容器 + 数据
docker compose down -v
```

### 4. 配置环境变量

```bash
cp apps/api/.env.example apps/api/.env
```

如果使用 docker-compose 的默认配置，无需修改 `.env`。

### 5. 初始化数据库表结构

```bash
cd apps/api
npx prisma migrate dev --name init
cd ../..
```

### 6. 启动开发服务器

```bash
pnpm dev
```

| 服务 | 地址 |
|---|---|
| 前端 | http://localhost:5173 |
| 后端 API | http://localhost:3000 |
| Swagger 文档 | http://localhost:3000/api-docs |
| 设计原型 | http://localhost:4311/moneykeeper/index.html |

## API 接口

| 方法 | 路径 | 说明 | 认证 |
|---|---|---|---|
| POST | /api/auth/register | 注册 | 否 |
| POST | /api/auth/login | 登录 | 否 |
| GET | /api/auth/me | 获取当前用户 | 是 |
| POST | /api/transactions | 添加记录 | 是 |
| GET | /api/transactions | 获取列表(分页) | 是 |
| PUT | /api/transactions/:id | 修改记录 | 是 |
| DELETE | /api/transactions/:id | 删除记录 | 是 |

## Lint / 格式化

```bash
pnpm lint         # 自动修复
pnpm lint:check   # 仅检查
pnpm format       # 仅格式化
```

## 测试步骤

1. 访问 http://localhost:5173，自动跳转到登录页
2. 点击"立即注册"，创建新账号
3. 登录后进入记账本页面
4. 点击"记一笔"，选择收入/支出，填写金额、分类、日期
5. 查看列表，可筛选收入/支出
6. 点击记录右侧的 ··· 可编辑或删除
7. 访问 http://localhost:3000/api-docs 查看完整 API 文档
