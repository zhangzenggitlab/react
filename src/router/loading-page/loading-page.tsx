import type { ComponentType } from 'react'

export const LoadingPage = <P extends object>(Component: ComponentType<P>): ComponentType<P> => {
  const WrappedComponent = (props: P) => <Component {...props} />
  WrappedComponent.displayName = `LoadingPage(${Component.displayName || Component.name || 'Component'})`
  return WrappedComponent
}
