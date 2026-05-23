import type { ThemeConfig } from 'antd'

const colorPrimary = '#1890ff'
export const lightTheme: ThemeConfig = {
  token: {
    colorPrimary,
  },
  components: {
    Menu: {
      itemBg: 'transparent',
      subMenuItemBg: 'transparent',
      itemColor: 'rgba(0, 0, 0, 0.65)',
      itemHoverColor: 'rgba(0, 0, 0, 0.9)',
      itemSelectedColor: 'rgba(0, 0, 0, 0.9)',
      subMenuItemSelectedColor: colorPrimary,
      itemHoverBg: 'rgba(0, 0, 0, 0.04)',
      itemActiveBg: 'rgba(0, 0, 0, 0.04)',
      itemSelectedBg: 'rgba(0, 0, 0, 0.04)',
      iconSize: 14,
      itemBorderRadius: 8,
      subMenuItemBorderRadius: 8,
      itemHeight: 36,
      itemMarginBlock: 4,

      collapsedWidth: 64,
      activeBarWidth: 0,
      activeBarHeight: 0,
      activeBarBorderWidth: 0,
    },
  },
}
