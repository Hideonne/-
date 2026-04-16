import { ref, type Ref } from 'vue'

interface UseTableDataOptions {
  api?: (params: any) => Promise<any>
  data?: any[]
  initialPage?: number
  initialPageSize?: number
}

interface Pagination {
  currentPage: number
  pageSize: number
}

interface TableDataResult {
  tableData: Ref<any[]>
  total: Ref<number>
  loading: Ref<boolean>
  pagination: Ref<Pagination>
  queryParams: Ref<Record<string, any>>
  loadData: (params?: any) => Promise<void>
  handleSizeChange: (size: number) => void
  handleCurrentChange: (current: number) => void
  resetQuery: () => void
}

export function useTableData(options: UseTableDataOptions): TableDataResult {
  const { api, data, initialPage = 1, initialPageSize = 10 } = options

  // 响应式数据
  const loading = ref(false)
  const tableData = ref<any[]>([])
  const total = ref(0)
  const pagination = ref<Pagination>({
    currentPage: initialPage,
    pageSize: initialPageSize,
  })
  const queryParams = ref<Record<string, any>>({})

  // 加载数据
  const loadData = async (params?: any) => {
    loading.value = true
    try {
      if (api) {
        // 通过接口获取数据
        const response = await api({
          ...queryParams.value,
          page: pagination.value.currentPage,
          pageSize: pagination.value.pageSize,
          ...params,
        })
        tableData.value = response.data || []
        total.value = response.total || 0
      } else if (data) {
        // 直接使用传入的数据
        tableData.value = data
        total.value = data.length
      }
    } catch (error) {
      console.error('加载数据失败:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  // 处理分页大小变化
  const handleSizeChange = (size: number) => {
    pagination.value.pageSize = size
    loadData()
  }

  // 处理页码变化
  const handleCurrentChange = (current: number) => {
    pagination.value.currentPage = current
    loadData()
  }

  // 重置查询
  const resetQuery = () => {
    // 重置查询参数
    Object.keys(queryParams.value).forEach((key) => {
      queryParams.value[key] = ''
    })
    // 重置到第一页
    pagination.value.currentPage = 1
    loadData()
  }

  return {
    tableData,
    total,
    loading,
    pagination,
    queryParams,
    loadData,
    handleSizeChange,
    handleCurrentChange,
    resetQuery,
  }
}
