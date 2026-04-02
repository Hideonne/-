import request from '@/utils/request'

export interface UserInfo {
  id: number
  username: string
  realName?: string
  role: string
}

export interface LoginResponse {
  token: string
  user: UserInfo
}

export function login(username: string, password: string) {
  return request.post<LoginResponse>('/auth/login', { username, password }, { showLoading: false } as object)
}

export function logout() {
  return request.post('/auth/logout')
}

export function getCurrentUser() {
  return request.get<UserInfo>('/auth/me')
}
