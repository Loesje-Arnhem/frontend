export type MenuItem = {
  id: number
  title: string
  url: string
  external?: boolean
}

export type MenuItemWithChildren = MenuItem & {
  children?: MenuItem[]
}

export type SiteHeader = {
  title: string
  text: string
  btn?: { link: string, label: string }
}
