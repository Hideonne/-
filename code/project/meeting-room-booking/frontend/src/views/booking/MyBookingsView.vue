<template>
  <div class="my-bookings">
    <h2>我的预订</h2>
    <el-table :data="bookings" v-loading="loading" stripe>
      <el-table-column prop="roomName" label="会议室" width="120" />
      <el-table-column prop="bookingDate" label="日期" width="120" />
      <el-table-column prop="startTime" label="开始" width="80" />
      <el-table-column prop="endTime" label="结束" width="80" />
      <el-table-column prop="title" label="会议主题" min-width="150" />
      <el-table-column prop="attendeeCount" label="人数" width="80" />
      <el-table-column label="操作" width="100" fixed="right">
        <template #default="{ row }">
          <el-button type="danger" link @click="handleCancel(row)">取消</el-button>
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
import { getMyBookings, cancelBooking, type Booking } from '@/api/booking'

const bookings = ref<Booking[]>([])
const loading = ref(false)
const page = ref(1)
const size = ref(10)
const total = ref(0)

async function fetchBookings() {
  loading.value = true
  try {
    const res = await getMyBookings(page.value, size.value)
    bookings.value = res.records || []
    total.value = res.total || 0
  } finally {
    loading.value = false
  }
}

function handleCancel(booking: Booking) {
  ElMessageBox.confirm(`确定要取消「${booking.title}」的预订吗？`, '取消预订', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await cancelBooking(booking.id)
      ElMessage.success('已取消')
      fetchBookings()
    } catch {
      // 错误已由 request 拦截器处理
    }
  }).catch(() => {})
}

onMounted(fetchBookings)
</script>

<style scoped>
.my-bookings {
  padding: 20px;
}
</style>
