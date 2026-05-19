import { http } from '@/common/hooks'

/** 登录接口 */
export const PostApiAiUserLogin = async (
  data: PostApiAiUserLogin.RequestBody
): Promise<PostApiAiUserLogin.Response['data']> => {
  return http.post(API_URL + '/api/ai/user/login', { data })
}
