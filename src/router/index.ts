export * from './router.tsx'
export * from './route-guard'
export {
  findRouteByName,
  findRouteByPath,
  findRouteChain,
  getRouteConfigs,
  isRouteMatched,
  normalizePath,
} from '@/common/utils/route-config'
