import { Upload as AntUpload, UploadProps as AntUploadProps, message } from 'antd'

export interface UploadFileProps {
  /** 上传路径 */
  url: string
}

export type UploadProps = Omit<AntUploadProps, 'headers'> &
  BaseComponent & {
    /** 上传成功回调 */
    onSuccess?: (file: UploadFileProps) => Promise<any>
    headers?: { token: string }
  }

export const Upload = (props: UploadProps) => {
  const {
    children = null,
    action = '/cos/upload',
    onSuccess = () => {},
    headers = { token: sessionStorage.getItem('token') || '' },
    ...prop
  } = props

  return (
    <AntUpload
      headers={headers}
      action={action}
      onChange={(file) => {
        if (file.file.status === 'done' && file?.file?.response?.code !== 200) {
          message.error(file?.file?.response.msg)
        }

        if (file.file.status === 'done' && file?.file?.response?.code === 200) {
          onSuccess({ url: file?.file?.response.data })
        }
      }}
      {...prop}
    >
      {children}
    </AntUpload>
  )
}
