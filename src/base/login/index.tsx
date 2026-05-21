import { clsx } from 'clsx'
import { css } from '@emotion/css'
import { LockOutlined, UserOutlined } from '@ant-design/icons'
import { Checkbox, Form, Input, Tabs, theme, Flex, message } from 'antd'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

import { Button } from '@/components'
import Logo from '@/assets/logo.svg'

type LoginFormValues = PostApiAiUserLogin.RequestBody & {
  checked?: boolean
}

const Login = () => {
  const navigate = useNavigate()
  const { colorPrimary } = theme.getDesignToken()
  const [form] = Form.useForm<LoginFormValues>()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      navigate('/dashboard', { replace: true })
    }
  }, [navigate])

  async function handleLogin(values: LoginFormValues) {
    const { account, password } = values
    const data = await $.api.PostApiAiUserLogin({ account, password })

    if (data?.token) {
      localStorage.setItem('token', data.token)
    }

    message.success('登录成功')
    navigate('/welcome', { replace: true })
  }
  return (
    <div
      className={clsx(login, 'w-full relative width height')}
      style={{
        height: '100vh',
        boxSizing: 'border-box',
        padding: '52px 24px 24px',
        background:
          'radial-gradient(circle at 60% 20%, rgba(22, 119, 255, 0.12), transparent 28%), linear-gradient(135deg, #ffffff 0%, #f6fbff 48%, #f4f0ff 100%)',
      }}
    >
      <div className={'login-container'}>
        <div className={'login-header mb-12'}>
          <div className={'w-full flex items-center justify-center gap-2'}>
            <img src={Logo} alt="logo" className={'w-10 h-10'} />
            <span className={'text-3xl font-bold italic'}>{TITLE}</span>
          </div>
        </div>

        <div className={'login-form'}>
          <Tabs
            defaultActiveKey="1"
            centered
            items={[
              {
                key: '1',
                label: '账户密码登录',
              },
            ]}
          />

          <Form layout={'vertical'} initialValues={{ checked: true }} form={form} onFinish={handleLogin}>
            <Form.Item
              name="account"
              rules={[{ required: true, message: '请输入用户名' }]}
              style={{ marginBottom: 24 }}
            >
              <Input placeholder="用户名: react" prefix={<UserOutlined />} size={'large'} allowClear />
            </Form.Item>
            <Form.Item name="password" rules={[{ required: true, message: '请输入密码' }]} style={{ marginBottom: 24 }}>
              <Input.Password placeholder="密码: 123456" prefix={<LockOutlined />} size={'large'} />
            </Form.Item>
            <Form.Item style={{ marginBottom: 24 }}>
              <Flex justify="space-between" align="center">
                <Form.Item name="checked" noStyle valuePropName="checked">
                  <Checkbox>自动登录</Checkbox>
                </Form.Item>
                <a style={{ color: colorPrimary }}>忘记密码?</a>
              </Flex>
            </Form.Item>

            <Form.Item className={'w-full'}>
              <Button type={'primary'} htmlType="submit" className={'w-full'} size={'large'}>
                登录
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  )
}

export default Login

const login = css`
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: auto;

  .login-container {
    flex: 1;
    padding: 100px 0 32px 0;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .login-header {
    text-align: center;
  }

  .login-form {
    width: 328px;
  }

  .login-footer {
    padding-bottom: 24px;
  }

  .pointer {
    cursor: pointer;
  }

  .ml-auto {
    margin-left: auto;
  }

  .hover-primary:hover {
    color: var(--ant-primary-color);
  }

  a {
    cursor: pointer;
    transition: color 0.3s;
  }

  a:hover {
    color: var(--ant-primary-color) !important;
  }
`
