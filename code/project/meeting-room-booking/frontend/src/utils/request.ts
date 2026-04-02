import axios, { type AxiosRequestConfig } from 'axios'
import { ElLoading, ElMessage } from 'element-plus'
import type { LoadingInstance } from 'element-plus/es/components/loading/src/loading'
import config from '@/config'

const request = axios.create({
  baseURL: config.apiBaseUrl,
  timeout: config.timeout,
  headers: {
    'Content-Type': 'application/json'
  }
})

let loadingInstance: LoadingInstance | null = null

request.interceptors.request.use(
  (cfg) => {
    const options = cfg as AxiosRequestConfig & { showLoading?: boolean; loadingText?: string }
    if (options.showLoading !== false) {
      loadingInstance = ElLoading.service({
        lock: true,
        text: options.loadingText || '加载中...'
      })
    }

    const token = localStorage.getItem('token')
    if (token) {
      cfg.headers!.Authorization = token
    }

    if (config.debug && (cfg as AxiosRequestConfig & { debug?: boolean }).debug) {
      console.log('[API Request]', cfg.method?.toUpperCase(), cfg.url, { params: cfg.params, data: cfg.data })
    }
    return cfg
  },
  (error) => {
    loadingInstance?.close()
    return Promise.reject(error)
  }
)

request.interceptors.response.use(
  (response) => {
    loadingInstance?.close()

    const { data, config: cfg } = response
    const options = cfg as AxiosRequestConfig & { showError?: boolean }

    if (data.code !== undefined && data.code !== 200) {
      if (options.showError !== false) {
        ElMessage.error(data.message || '请求失败')
      }
      if (data.code === 401) {
        handleUnauthorized()
      }
      if (data.code === 403) {
        ElMessage.error(data.message || '您没有权限执行此操作')
      }
      return Promise.reject(new Error(data.message || '请求失败'))
    }

    return data.data ?? data
  },
  (error) => {
    loadingInstance?.close()

    const { response, config: cfg } = error
    let errorMessage = '网络请求失败'

    if (response) {
      switch (response.status) {
        case 400:
          errorMessage = '请求参数错误'
          break
        case 401:
          errorMessage = '未授权，请先登录'
          handleUnauthorized()
          break
        case 403:
          errorMessage = '没有权限访问'
          break
        case 404:
          errorMessage = '请求的资源不存在'
          break
        case 500:
          errorMessage = '服务器错误'
          break
        default:
          errorMessage = response.data?.message || `请求失败(${response.status})`
      }
    } else if (error.code === 'ECONNABORTED') {
      errorMessage = '请求超时，请稍后重试'
    } else if (!window.navigator.onLine) {
      errorMessage = '网络连接已断开，请检查网络'
    }

    if (cfg?.showError !== false && response?.status !== 401) {
      ElMessage.error(errorMessage)
    }

    return Promise.reject(error)
  }
)

function handleUnauthorized() {
  localStorage.removeItem('token')
  localStorage.removeItem('userInfo')
  ElMessage.info('登录已过期，请重新登录')
  window.location.href = '/#/login'
}

export default {
  get<T = unknown>(url: string, params?: object, options?: AxiosRequestConfig): Promise<T> {
    return request.get(url, { params, ...options }) as Promise<T>
  },
  post<T = unknown>(url: string, data?: object, options?: AxiosRequestConfig): Promise<T> {
    return request.post(url, data, options) as Promise<T>
  },
  put<T = unknown>(url: string, data?: object, options?: AxiosRequestConfig): Promise<T> {
    return request.put(url, data, options) as Promise<T>
  },
  delete<T = unknown>(url: string, params?: object, options?: AxiosRequestConfig): Promise<T> {
    return request.delete(url, { params, ...options }) as Promise<T>
  }
}

export { request }
