type VendorRule = {
  test: (id: string) => boolean
  chunk: string
}

const vendorRules: VendorRule[] = [
  {
    test: (id) => id.includes('/node_modules/react/') || id.includes('/node_modules/react-dom/'),
    chunk: 'vendor-react',
  },
  {
    test: (id) => id.includes('/node_modules/react-router/') || id.includes('/node_modules/react-router-dom/'),
    chunk: 'vendor-router',
  },
  {
    test: (id) => id.includes('/node_modules/antd/') || id.includes('/node_modules/@ant-design/'),
    chunk: 'vendor-antd',
  },
  {
    test: (id) => id.includes('/node_modules/echarts/'),
    chunk: 'vendor-echarts',
  },
  {
    test: (id) => id.includes('/node_modules/dayjs/'),
    chunk: 'vendor-dayjs',
  },
]

export function vendorChunks(id: string) {
  if (!id.includes('node_modules')) return undefined

  const normalizedId = id.replace(/\\/g, '/')
  const matchedRule = vendorRules.find((rule) => rule.test(normalizedId))
  if (matchedRule) return matchedRule.chunk

  return 'vendor-misc'
}
