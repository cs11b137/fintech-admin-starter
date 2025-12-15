# fintech-admin-starter

Vue3 + TypeScript + Vite 的中后台脚手架（Pinia / Vue Router 动态路由 / Element Plus / Axios / RBAC / Mock / 工程化）。

## 功能清单

- 登录页（mock 账号密码）
- Token 管理（localStorage）
- Axios 拦截器：自动携带 token、统一错误处理、401 自动退出登录
- RBAC：`User -> Roles -> Permissions`
- 动态路由：登录后从 `/api/menu` mock 获取菜单树与权限点，生成可访问路由并 `router.addRoute()`
- 侧边栏菜单：基于“可访问路由”渲染
- 面包屑：随路由变化
- 按钮级权限：`v-permission` 指令 + `hasPermission()` 方法
- 字典中心：`useDictStore`（缓存、按 key 获取、mock 异步拉取）
- 通用 CRUD 示例：用户管理（查询/表格/分页/新增编辑弹窗，mock 数据）
- 工程规范：ESLint + Prettier + Stylelint、Commitlint + Husky + lint-staged
- GitHub Actions：lint（可选 build）

## 快速开始

```bash
pnpm i
pnpm dev
```

访问：`http://localhost:5173`

### Mock 登录账号

- `admin / 123456`：拥有全部权限
- `auditor / 123456`：只读权限（按钮权限会隐藏）

## 目录结构

```txt
src/
  main.ts
  app/            # 应用初始化：路由守卫、动态路由挂载
  router/         # 静态路由、动态路由生成
  store/          # pinia
  api/            # axios 实例、模块 api
  mock/           # 本地 mock：用户、菜单、字典、crud
  layouts/        # 基础布局：Sidebar/Header/Breadcrumb
  views/          # 页面：login、dashboard、system/users
  components/     # 通用组件：QueryForm、ProTable、CrudDialog
  directives/     # 权限指令
  utils/          # token、permission、storage
  styles/
  types/          # 权限、菜单、路由、接口类型
```

## RBAC / 动态路由说明

- 登录成功后，`useUserStore().fetchMenuAndPerms()` 请求 `/api/menu`（mock）返回：
  - `menus`：菜单树（包含 `component` 指向 `src/views/**`）
  - `permissions`：按钮级权限点（如 `system:user:add`）
- `src/router/dynamic.ts` 将 `menus` 转为 `RouteRecordRaw[]`：
  - 通过 `import.meta.glob('../views/**/*.vue')` 进行按需组件映射
  - 调用 `router.addRoute(LAYOUT_ROUTE_NAME, route)` 动态挂载到布局路由下
- 侧边栏 `src/layouts/components/Sidebar.vue` 从“可访问路由树”渲染菜单（非写死）
- 按钮级权限：
  - `v-permission="'system:user:add'"` 或 `v-permission="['a','b']"`（任一满足即可显示）
  - 工具方法：`src/utils/permission.ts#hasPermission`

## 可用脚本

- `pnpm dev`：开发
- `pnpm build`：生产构建（含 `vue-tsc`）
- `pnpm preview`：预览
- `pnpm lint`：ESLint + Stylelint + Prettier check
- `pnpm format`：Prettier write

## Roadmap

- 接入真实后端鉴权（refresh token / 单点登录）
- 多主题与暗黑模式
- 多 Tab（keep-alive + 标签页）
- 权限点可视化管理与角色管理
- 更强的 ProTable / SchemaForm 能力

