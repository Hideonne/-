<template>
  <div class="home-container">
    <h1>Table 组件测试</h1>
    <Table
      :columns="columns"
      :api="fetchData"
      :showQuery="true"
      :showPagination="true"
      :showAction="true"
    >
      <template #action="{ row, index }">
        <el-button size="small" type="primary" @click="edit(row, index)"
          >编辑</el-button
        >
        <el-button size="small" type="danger" @click="deleteRow(row, index)"
          >删除</el-button
        >
      </template>
    </Table>
  </div>
</template>

<script setup lang="ts">
import Table from '@/components/Table/index.vue'

// 测试数据
const testData = [
  {
    id: 1,
    name: '张三',
    age: 25,
    gender: '男',
    status: 1,
    createTime: '2024-01-01',
  },
  {
    id: 2,
    name: '李四',
    age: 30,
    gender: '女',
    status: 1,
    createTime: '2024-01-02',
  },
  {
    id: 3,
    name: '王五',
    age: 35,
    gender: '男',
    status: 0,
    createTime: '2024-01-03',
  },
  {
    id: 4,
    name: '赵六',
    age: 28,
    gender: '女',
    status: 1,
    createTime: '2024-01-04',
  },
  {
    id: 5,
    name: '钱七',
    age: 32,
    gender: '男',
    status: 0,
    createTime: '2024-01-05',
  },
  {
    id: 6,
    name: '孙八',
    age: 26,
    gender: '女',
    status: 1,
    createTime: '2024-01-06',
  },
  {
    id: 7,
    name: '周九',
    age: 29,
    gender: '男',
    status: 1,
    createTime: '2024-01-07',
  },
  {
    id: 8,
    name: '吴十',
    age: 31,
    gender: '女',
    status: 0,
    createTime: '2024-01-08',
  },
  {
    id: 9,
    name: '郑一',
    age: 27,
    gender: '男',
    status: 1,
    createTime: '2024-01-09',
  },
  {
    id: 10,
    name: '王二',
    age: 33,
    gender: '女',
    status: 1,
    createTime: '2024-01-10',
  },
  {
    id: 11,
    name: '张三',
    age: 25,
    gender: '男',
    status: 1,
    createTime: '2024-01-11',
  },
  {
    id: 12,
    name: '李四',
    age: 30,
    gender: '女',
    status: 1,
    createTime: '2024-01-12',
  },
  {
    id: 13,
    name: '王五',
    age: 35,
    gender: '男',
    status: 0,
    createTime: '2024-01-13',
  },
  {
    id: 14,
    name: '赵六',
    age: 28,
    gender: '女',
    status: 1,
    createTime: '2024-01-14',
  },
  {
    id: 15,
    name: '钱七',
    age: 32,
    gender: '男',
    status: 0,
    createTime: '2024-01-15',
  },
]

// 列配置
const columns = [
  {
    prop: 'id',
    label: 'ID',
    width: 80,
    fixed: 'left',
    align: 'center',
    headerAlign: 'center',
  },
  {
    prop: 'name',
    label: '姓名',
    hasQuery: true,
    queryConfig: {
      type: 'input',
      placeholder: '请输入姓名',
    },
  },
  {
    prop: 'age',
    label: '年龄',
    width: 80,
    align: 'center',
    headerAlign: 'center',
    sortable: true,
  },
  {
    prop: 'gender',
    label: '性别',
    width: 80,
    align: 'center',
    headerAlign: 'center',
    formatter: (row: any) => {
      return row.gender === '男' ? '男' : '女'
    },
  },
  {
    prop: 'status',
    label: '状态',
    width: 100,
    align: 'center',
    headerAlign: 'center',
    hasQuery: true,
    queryConfig: {
      type: 'select',
      options: [
        { label: '启用', value: 1 },
        { label: '禁用', value: 0 },
      ],
    },
    formatter: (row: any) => {
      return row.status === 1 ? '启用' : '禁用'
    },
  },
  {
    prop: 'createTime',
    label: '创建时间',
    align: 'center',
    headerAlign: 'center',
    hasQuery: true,
    queryConfig: {
      type: 'daterange',
    },
  },
]

// 测试接口方法
const fetchData = async (params: any) => {
  // 模拟网络延迟
  await new Promise((resolve) => setTimeout(resolve, 500))

  // 模拟分页
  const page = params.page || 1
  const pageSize = params.pageSize || 10
  const start = (page - 1) * pageSize
  const end = start + pageSize

  const paginatedData = testData.slice(start, end)

  return {
    data: paginatedData,
    total: testData.length,
  }
}

// 编辑方法
const edit = (row: any, index: number) => {
  console.log('编辑:', row, index)
  // 这里可以添加编辑逻辑
}

// 删除方法
const deleteRow = (row: any, index: number) => {
  console.log('删除:', row, index)
  // 这里可以添加删除逻辑
}
</script>

<style scoped>
.home-container {
  padding: 20px;
}

h1 {
  margin-bottom: 20px;
  font-size: 24px;
  color: #333;
}
</style>
