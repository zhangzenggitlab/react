import { Drawer as AntDrawer, type DrawerProps as AntDrawerProps } from 'antd'

export interface DrawerProps extends AntDrawerProps {
  title?: string
  open: boolean
}

export const Drawer = (props: DrawerProps) => {
  const { children = null, maskClosable = true } = props

  return (
    <AntDrawer maskClosable={maskClosable} {...props}>
      {children}
    </AntDrawer>
  )
}
