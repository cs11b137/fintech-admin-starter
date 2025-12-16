# fintech-admin-starter

A Vue 3 + TypeScript + Vite admin dashboard starter (Pinia / Vue Router dynamic routes / Element Plus / Axios / RBAC / Mock / Engineering best practices).

## Features

- Login page (mock username/password)
- Token management (localStorage)
- Axios interceptors: auto attach token, unified error handling, auto logout on 401
- RBAC: `User -> Roles -> Permissions`
- Dynamic routes: after login, fetch menu tree & permission points from mocked `/api/menu`, generate accessible routes and mount via `router.addRoute()`
- Sidebar menu: rendered from the “accessible route tree”
- Breadcrumb: updates with route changes
- Button-level permissions: `v-permission` directive + `hasPermission()` helper
- Dictionary center: `useDictStore` (cache, get by key, mocked async fetch)
- Generic CRUD example: User Management (search / table / pagination / create & edit dialog, mock data)
- Tooling: ESLint + Prettier + Stylelint, Commitlint + Husky + lint-staged
- GitHub Actions: lint (optional build)

## Quick Start

```bash
pnpm i
pnpm dev
```

Open: `http://localhost:5173`

### Mock Accounts

- `admin / 123456`: full permissions
- `auditor / 123456`: read-only permissions (buttons will be hidden by permission checks)

## Project Structure

```txt
src/
  main.ts
  app/            # App bootstrap: guards, dynamic route mounting
  router/         # Static routes, dynamic route generator
  store/          # Pinia stores
  api/            # Axios instance & API modules
  mock/           # Local mocks: user, menu, dict, CRUD
  layouts/        # Base layout: Sidebar/Header/Breadcrumb
  views/          # Pages: login, dashboard, system/users
  components/     # Reusable components: QueryForm, ProTable, CrudDialog
  directives/     # Custom directives (permissions)
  utils/          # token, permission, storage
  styles/
  types/          # permission, menu, route, API response types
```

## RBAC & Dynamic Routing

- After a successful login, `useUserStore().fetchMenuAndPerms()` requests `/api/menu` (mock) and returns:
  - `menus`: a menu tree (with `component` pointing to `src/views/**`)
  - `permissions`: button-level permission codes (e.g. `system:user:add`)
- `src/router/dynamic.ts` converts `menus` into `RouteRecordRaw[]`:
  - Uses `import.meta.glob('../views/**/*.vue')` for lazy component mapping
  - Calls `router.addRoute(LAYOUT_ROUTE_NAME, route)` to mount routes under the layout route
- Sidebar `src/layouts/components/Sidebar.vue` renders menus from the accessible route tree (not hard-coded)
- Button-level permissions:
  - `v-permission="'system:user:add'"` or `v-permission="['a','b']"` (shows if **any** permission matches)
  - Helper: `src/utils/permission.ts#hasPermission`

## Scripts

- `pnpm dev`: start dev server
- `pnpm build`: production build (includes `vue-tsc`)
- `pnpm preview`: preview build output
- `pnpm lint`: ESLint + Stylelint + Prettier check
- `pnpm format`: Prettier write

## Roadmap

- Real backend auth integration (refresh token / SSO)
- Multi-theme & dark mode
- Multi-tab (keep-alive + tab bar)
- Visual permission management & role management
- More powerful ProTable / SchemaForm
