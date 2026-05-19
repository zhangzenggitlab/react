/**
 * @description 登录接口
 * @base API_URL
 * @path /api/ai/user/login
 * @method post
 * @tags User
 * @updateTime 2026-05-19 17:28:00
 */
declare namespace PostApiAiUserLogin {
  interface RequestBody {
    /** 用户名 */
    account: string

    /** 密码 */
    password: string
  }

  interface ResponseData {
    /** 登录凭证 */
    token: string
  }

  interface Response {
    /** 状态码 */
    code: number

    /** 状态描述 */
    msg: string

    /** 数据 */
    data?: ResponseData
  }
}
