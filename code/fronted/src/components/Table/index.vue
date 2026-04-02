<template>
  <div class="table-container">
    <!-- 查询区域 -->
    <el-form
      :inline="true"
      class="query-area"
      v-if="
        showQuery &&
        columns.some((column) => column.hasQuery && column.queryConfig)
      "
    >
      <el-row :gutter="20">
        <template v-for="column in columns">
          <el-col
            :key="column.prop"
            v-if="column?.hasQuery && column?.queryConfig"
            :xs="24"
            :sm="12"
            :md="8"
            :lg="6"
            :xl="4"
          >
            <el-form-item :label="column.label">
              <!-- 输入框 -->
              <el-input
                v-if="column?.queryConfig?.type === 'input'"
                v-model="queryParams[column.prop]"
                :placeholder="
                  column.queryConfig.placeholder || `请输入${column.label}`
                "
                @keyup.enter="handleQuery"
              />
              <!-- 选择器 -->
              <el-select
                v-else-if="column?.queryConfig?.type === 'select'"
                v-model="queryParams[column.prop]"
                :placeholder="
                  column.queryConfig.placeholder || `请选择${column.label}`
                "
                clearable
              >
                <el-option
                  v-for="option in column.queryConfig.options"
                  :key="option.value"
                  :label="option.label"
                  :value="option.value"
                />
              </el-select>
              <!-- 日期选择器 -->
              <el-date-picker
                v-else-if="column.queryConfig.type === 'date'"
                v-model="queryParams[column.prop]"
                type="date"
                :placeholder="
                  column.queryConfig.placeholder || `请选择${column.label}`
                "
                style="width: 100%"
              />
              <!-- 日期范围选择器 -->
              <el-date-picker
                v-else-if="column.queryConfig.type === 'daterange'"
                v-model="queryParams[column.prop]"
                type="daterange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                style="width: 100%"
              />
              <!-- 开关 -->
              <el-switch
                v-else-if="column.queryConfig.type === 'switch'"
                v-model="queryParams[column.prop]"
              />
              <!-- 单选框 -->
              <el-radio-group
                v-else-if="column.queryConfig.type === 'radio'"
                v-model="queryParams[column.prop]"
              >
                <el-radio
                  v-for="option in column.queryConfig.options"
                  :key="option.value"
                  :label="option.value"
                >
                  {{ option.label }}
                </el-radio>
              </el-radio-group>
              <!-- 多选框 -->
              <el-checkbox-group
                v-else-if="column.queryConfig.type === 'checkbox'"
                v-model="queryParams[column.prop]"
              >
                <el-checkbox
                  v-for="option in column.queryConfig.options"
                  :key="option.value"
                  :label="option.value"
                >
                  {{ option.label }}
                </el-checkbox>
              </el-checkbox-group>
            </el-form-item>
          </el-col>
        </template>

        <el-col
          :xs="24"
          :sm="24"
          :md="24"
          :lg="24"
          :xl="24"
          class="query-buttons"
        >
          <el-form-item>
            <el-button type="primary" @click="handleQuery">查询</el-button>
            <el-button @click="customResetQuery">重置</el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>

    <!-- 表格 -->
    <el-table
      :data="tableData"
      style="width: 100%"
      v-loading="loading"
      {...tableProps}
      v-bind="tableProps"
    >
      <el-table-column
        v-for="column in columns"
        :key="column.prop"
        :prop="column.prop"
        :label="column.label"
        :width="column.width"
        :min-width="column.minWidth"
        :sortable="column.sortable"
        :fixed="column.fixed"
        :align="column.align"
        :header-align="column.headerAlign"
      >
        <template #default="scope" v-if="column.formatter">
          {{
            column.formatter(
              scope.row,
              scope.column,
              scope.row[column.prop],
              scope.$index
            )
          }}
        </template>
      </el-table-column>
      <!-- 操作列 -->
      <el-table-column v-if="showAction" label="操作" width="180">
        <template #default="scope">
          <slot name="action" :row="scope.row" :index="scope.$index"></slot>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <div class="pagination" v-if="showPagination">
      <el-pagination
        v-model:current-page="pagination.currentPage"
        v-model:page-size="pagination.pageSize"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { watch, onMounted } from 'vue'
import { useTableData } from '@/hooks/useTableData'

// 定义 Props
const props = defineProps<{
  // 列配置
  columns: Array<{
    prop: string
    label: string
    width?: string | number
    minWidth?: string | number
    formatter?: (row: any, column: any, cellValue: any, index: number) => string
    // 是否有查询项
    hasQuery?: boolean
    // 查询配置
    queryConfig?: {
      type:
        | 'input'
        | 'select'
        | 'date'
        | 'daterange'
        | 'switch'
        | 'radio'
        | 'checkbox'
        | string
      placeholder?: string
      options?: Array<{
        label: string
        value: any
      }>
    }
    // 是否排序
    sortable?: boolean | string
    // 是否固定
    fixed?: string | 'left' | 'right'
    // 对齐方式
    align?: string | 'left' | 'center' | 'right'
    // 表头对齐方式
    headerAlign?: string | 'left' | 'center' | 'right'
  }>
  // 数据接口
  api?: (params: any) => Promise<any>
  // 直接数据
  data?: any[]
  // 分页配置
  pagination?: {
    currentPage: number
    pageSize: number
  }
  // 是否显示查询区域
  showQuery?: boolean
  // 是否显示分页
  showPagination?: boolean
  // 是否显示操作列
  showAction?: boolean
  // 其他参数
  otherParams?: Record<string, any>
  // 表格属性集合
  tableProps?: Record<string, any>
}>()

// 定义 Emits
const emit = defineEmits<{
  // 数据加载成功
  'load-success': [data: any[]]
  // 数据加载失败
  'load-error': [error: any]
  // 分页变化
  'pagination-change': [pagination: { currentPage: number; pageSize: number }]
  // 查询参数变化
  'query-change': [params: any]
}>()

// 使用 hooks 处理表格数据
const {
  tableData,
  total,
  loading,
  pagination,
  queryParams,
  loadData,
  handleSizeChange,
  handleCurrentChange,
} = useTableData({
  api: props.api,
  data: props.data,
  initialPage: props.pagination?.currentPage || 1,
  initialPageSize: props.pagination?.pageSize || 10,
})

// 初始化查询参数
const initQueryParams = () => {
  props.columns.forEach((column) => {
    if (column.hasQuery && column.queryConfig) {
      queryParams.value[column.prop] = ''
    }
  })
}

// 处理查询
const handleQuery = () => {
  // 重置到第一页
  pagination.value.currentPage = 1
  loadData({ ...queryParams.value, ...props.otherParams })
  emit('query-change', queryParams.value)
}

// 自定义重置查询
const customResetQuery = () => {
  initQueryParams()
  handleQuery()
}

// 监听其他参数变化
watch(
  () => props.otherParams,
  () => {
    loadData({ ...queryParams.value, ...props.otherParams })
  },
  { deep: true }
)

// 监听直接数据变化
watch(
  () => props.data,
  (newData) => {
    if (newData) {
      // 直接数据变化时，手动更新 tableData 和 total
      tableData.value = newData
      total.value = newData.length
    }
  },
  { deep: true }
)

// 组件挂载时初始化
onMounted(() => {
  initQueryParams()
  loadData({ ...queryParams.value, ...props.otherParams })
})
</script>

<style scoped lang="scss">
.table-container {
  width: 100%;
}

.query-area {
  margin-bottom: 20px;
}

.query-area :deep(.el-form-item) {
  width: 100%;
  margin-bottom: 12px;
}

.query-area :deep(.el-input) {
  width: 100%;
}

.query-area :deep(.el-select) {
  width: 100%;
}

.query-area :deep(.el-date-picker) {
  width: 100%;
}

.query-area :deep(.el-radio-group) {
  width: 100%;
  display: flex;
  gap: 16px;
}

.query-area :deep(.el-checkbox-group) {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.query-buttons {
  margin-top: 10px;
}

.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>
