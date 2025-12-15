export type MenuItem = {
  id: string
  name: string
  path: string
  title: string
  icon?: string
  component?: string
  redirect?: string
  permission?: string
  children?: MenuItem[]
}

export type MenuResponse = {
  menus: MenuItem[]
  permissions: string[]
}

