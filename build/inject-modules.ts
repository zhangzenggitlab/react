import path from 'path'

export function createInjectModules(srcPath: string): Record<string, [string, string]> {
  return {
    $: [path.join(srcPath, 'common'), '*'],
  }
}
