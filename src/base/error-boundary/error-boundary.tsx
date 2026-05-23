import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Button, Result } from 'antd'
import { isRouteErrorResponse, useRouteError } from 'react-router-dom'

interface ErrorFallbackProps {
  title?: string
  subTitle?: string
  onReset?: () => void
}

export const ErrorFallback = ({ title = '页面出错了', subTitle, onReset }: ErrorFallbackProps) => {
  return (
    <Result
      status="error"
      title={title}
      subTitle={subTitle ?? '抱歉，页面发生了未知错误，请稍后重试'}
      extra={[
        <Button key="home" type="primary" onClick={() => (window.location.href = '/')}>
          返回首页
        </Button>,
        onReset && (
          <Button key="retry" onClick={onReset}>
            重试
          </Button>
        ),
      ].filter(Boolean)}
    />
  )
}

function getRouteErrorMessage(error: unknown): string {
  if (isRouteErrorResponse(error)) {
    return error.statusText || `${error.status} ${error.data}`
  }
  if (error instanceof Error) {
    return error.message
  }
  if (typeof error === 'string') {
    return error
  }
  return '抱歉，页面发生了未知错误，请稍后重试'
}

/** React Router 路由级错误边界 */
export const ErrorPage = () => {
  const error = useRouteError()

  return <ErrorFallback subTitle={getRouteErrorMessage(error)} />
}

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  error: Error | null
}

/** React 组件级错误边界 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary]', error, info.componentStack)
  }

  handleReset = () => {
    this.setState({ error: null })
  }

  render() {
    if (this.state.error) {
      return <ErrorFallback subTitle={this.state.error.message} onReset={this.handleReset} />
    }

    return this.props.children
  }
}
