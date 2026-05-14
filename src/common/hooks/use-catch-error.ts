import React from 'react'

/**
 *
 * 捕获异常
 */
export const useCatchError = () => {
  React.useEffect(() => {
    window.onerror = (err) => {
      console.log(err)
    }

    return () => {
      window.onerror = null
    }
  }, [])
}
