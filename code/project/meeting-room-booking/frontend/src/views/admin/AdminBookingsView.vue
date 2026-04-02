<template>
  <div class="admin-bookings">
    <h2>预订管理</h2>
    <el-form :inline="true" class="filter-form">
      <el-form-item label="会议室">
        <el-select v-model="filters.roomId" placeholder="全部" clearable style="width: 160px">
          <el-option v-for="r in rooms" :key="r.id" :label="r.name" :value="r.id" />
        </el-select>
      </el-form-item>
      <el-form-item label="日期">
        <el-date-picker
          v-model="filters.date"
          type="date"
          placeholder="选择日期"
          value-format="YYYY-MM-DD"
          clearable
          style="width: 160px"
        />
      </el-form-item>
      <el-form-item label="状态">
        <el-select v-model="filters.status" placeholder="全部" clearable style="width: 120px">
          <el-option label="有效" value="ACTIVE" />
          <el-option label="已取消" value="CANCELLED" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="fetchBookings">查询</el-button>
        <el-button @click="resetFilters">重置</el-button>
      </el-form-item>
    </el-form>

    <el-table :data="bookings" v-loading="loading" stripe>
      <el-table-column prop="roomName" label="会议室" width="120" />
      <el-table-column prop="userName" label="预订人" width="100" />
      <el-table-column prop="bookingDate" label="日期" width="120" />
      <el-table-column prop="startTime" label="开始" width="90" />
      <el-table-column prop="endTime" label="结束" width="90" />
      <el-table-column prop="title" label="会议主题" min-width="150" />
      <el-table-column prop="attendeeCount" label="人数" width="80" />
      <el-table-column prop="status" label="状态" width="90">
        <template #default="{ row }">
          <el-tag :type="row.status === 'ACTIVE' ? 'success' : 'info'" size="small">
            {{ row.status === 'ACTIVE' ? '有效' : '已取消' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="100" fixed="right">
        <template #default="{ row }">
          <el-button
            v-if="row.status === 'ACTIVE'"
            type="danger"
            link
            @click="handleCancel(row)"
          >
            取消
          </el-button>
          <span v-else>-</span>
        </template>
      </el-table-column>
    </el-table>

    <el-pagination
      v-model:current-page="page"
      v-model:page-size="size"
      :total="total"
      :page-sizes="[10, 20, 50]"
      layout="total, sizes, prev, pager, next"
      @size-change="fetchBookings"
      @current-change="fetchBookings"
      style="margin-top: 16px"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getAdminBookings, cancelAdminBooking, getRooms, type Booking } from '@/api/booking'

const bookings = ref<Booking[]>([])
const rooms = ref<Array<{ id: number; name: string }>>([])
const loading = ref(false)
const page = ref(1)
const size = ref(10)
const total = ref(0)
const filters = ref({
  roomId: undefined as number | undefined,
  date: undefined as string | undefined,
  status: undefined as string | undefined
})

async function fetchRooms() {
  try {
    const list = await getRooms()
    rooms.value = list.map((r) => ({ id: r.id, name: r.name }))
  } catch {
    rooms.value = []
  }
}

async function fetchBookings() {
  loading.value = true
  try {
    const res = await getAdminBookings({
      roomId: filters.value.roomId,
      date: filters.value.date,
      status: filters.value.status,
      page: page.value,
      size: size.value
    })
    bookings.value = res.records || []
    total.value = res.total || 0
  } finally {
    loading.value = false
  }
}

function resetFilters() {
  filters.value = { roomId: undefined, date: undefined, status: undefined }
  page.value = 1
  fetchBookings()
}

function handleCancel(booking: Booking) {
  ElMessageBox.confirm(`确定要取消「${booking.title}」的预订吗？`, '取消预订', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(async () => {
      try {
        await cancelAdminBooking(booking.id)
        ElMessage.success('已取消')
        fetchBookings()
      } catch {
        // 错误已由 request 拦截器处理
      }
    })
    .catch(() => {})
}

onMounted(() => {
  fetchRooms()
  fetchBookings()
})
</script>

<style scoped>
.admin-bookings {
  padding: 20px;
}
.filter-form {
  margin-bottom: 16px;
}
</style>
