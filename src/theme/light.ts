import type { ThemeConfig } from 'antd'

export const lightTheme: ThemeConfig = {
  token: {
    colorPrimary: '#1890ff',
  },
  components: {
    Menu: {
      itemBg: 'transparent',
      subMenuItemBg: 'transparent',
      itemColor: 'rgba(0, 0, 0, 0.65)',
      itemHoverColor: 'rgba(0, 0, 0, 0.9)',
      itemSelectedColor: 'rgba(0, 0, 0, 0.9)',
      subMenuItemSelectedColor: 'rgba(0, 0, 0, 0.9)',
      itemHoverBg: 'rgba(0, 0, 0, 0.04)',
      itemActiveBg: 'rgba(0, 0, 0, 0.04)',
      itemSelectedBg: 'rgba(0, 0, 0, 0.04)',
      iconSize: 14,
      itemBorderRadius: 8,
      subMenuItemBorderRadius: 8,
      itemHeight: 40,
      itemMarginBlock: 4,
      itemMarginInline: 8,
      itemPaddingInline: 16,
      collapsedIconSize: 16,
      collapsedWidth: 64,
      activeBarWidth: 0,
      activeBarHeight: 0,
      activeBarBorderWidth: 0,
    },
  },
}
