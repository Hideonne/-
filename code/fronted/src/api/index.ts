import request from '@/utils/request'

// 示例 API 接口定义
export const api = {
  // 获取用户列表
  getUserList: (params?: any) => request.get('/api/users', params),
  // 获取用户详情
  getUserDetail: (id: number) => request.get(`/api/users/${id}`),
  // 创建用户
  createUser: (data: any) => request.post('/api/users', data),
  // 更新用户
  updateUser: (id: number, data: any) => request.put(`/api/users/${id}`, data),
  // 删除用户
  deleteUser: (id: number) => request.delete(`/api/users/${id}`),
  // 登录
  login: (data: any) => request.post('/api/login', data),
  // 登出
  logout: () => request.post('/api/logout'),
  // 获取菜单列表
  getMenuList: () => request.get('/api/menus'),
  // 获取角色列表
  getRoleList: (params?: any) => request.get('/api/roles', params),
  // 获取权限列表
  getPermissionList: (params?: any) => request.get('/api/permissions', params),
}

export default api
