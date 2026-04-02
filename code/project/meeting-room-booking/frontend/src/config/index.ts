const config = {
  development: {
    apiBaseUrl: '/api',
    timeout: 10000,
    debug: true
  },
  production: {
    apiBaseUrl: '/api',
    timeout: 10000,
    debug: false
  }
}

const env = (import.meta.env.MODE || 'development') as keyof typeof config
export default config[env]
export { config }
