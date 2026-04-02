<template>
  <div class="booking-page">
    <h2>预订会议室</h2>
    <el-row :gutter="16" v-loading="loading">
      <el-col :span="6" v-for="room in rooms" :key="room.id">
        <el-card class="room-card" shadow="hover">
          <template #header>
            <span>{{ room.name }}</span>
          </template>
          <div class="room-info">
            <p>{{ room.location || '-' }}</p>
            <p>容纳 {{ room.capacity }} 人</p>
            <p class="equipment" v-if="room.equipment">{{ room.equipment }}</p>
          </div>
          <el-button type="primary" @click="openBookDialog(room)">预订</el-button>
        </el-card>
      </el-col>
    </el-row>

    <el-dialog v-model="dialogVisible" title="预订会议室" width="500px" @close="resetForm">
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="会议室">
          <el-input :model-value="selectedRoom?.name" disabled />
        </el-form-item>
        <el-form-item label="预订日期" prop="bookingDate">
          <el-date-picker
            v-model="form.bookingDate"
            type="date"
            placeholder="选择日期"
            value-format="YYYY-MM-DD"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="开始时间" prop="startTime">
          <el-time-picker
            v-model="form.startTime"
            format="HH:mm"
            value-format="HH:mm"
            placeholder="开始时间"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="结束时间" prop="endTime">
          <el-time-picker
            v-model="form.endTime"
            format="HH:mm"
            value-format="HH:mm"
            placeholder="结束时间"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="会议主题" prop="title">
          <el-input v-model="form.title" placeholder="请输入会议主题" />
        </el-form-item>
        <el-form-item label="参会人数" prop="attendeeCount">
          <el-input-number v-model="form.attendeeCount" :min="1" :max="500" />
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input v-model="form.description" type="textarea" placeholder="会议描述（选填）" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { getRooms, createBooking, type BookingForm } from '@/api/booking'

const router = useRouter()
const rooms = ref<Array<{ id: number; name: string; location?: string; capacity: number; equipment?: string; status: string }>>([])
const loading = ref(false)
const dialogVisible = ref(false)
const selectedRoom = ref<{ id: number; name: string } | null>(null)
const formRef = ref<FormInstance>()
const submitLoading = ref(false)

const form = ref<BookingForm>({
  roomId: 0,
  bookingDate: '',
  startTime: '',
  endTime: '',
  title: '',
  attendeeCount: undefined,
  description: ''
})

const rules: FormRules = {
  bookingDate: [{ required: true, message: '请选择预订日期', trigger: 'change' }],
  startTime: [{ required: true, message: '请选择开始时间', trigger: 'change' }],
  endTime: [{ required: true, message: '请选择结束时间', trigger: 'change' }],
  title: [{ required: true, message: '请输入会议主题', trigger: 'blur' }]
}

async function fetchRooms() {
  loading.value = true
  try {
    rooms.value = await getRooms()
  } finally {
    loading.value = false
  }
}

function openBookDialog(room: { id: number; name: string }) {
  selectedRoom.value = room
  form.value = {
    roomId: room.id,
    bookingDate: '',
    startTime: '',
    endTime: '',
    title: '',
    attendeeCount: undefined,
    description: ''
  }
  dialogVisible.value = true
}

function resetForm() {
  selectedRoom.value = null
  form.value = {
    roomId: 0,
    bookingDate: '',
    startTime: '',
    endTime: '',
    title: '',
    attendeeCount: undefined,
    description: ''
  }
}

async function handleSubmit() {
  try {
    await formRef.value?.validate()
  } catch {
    return
  }
  if (form.value.startTime && form.value.endTime && form.value.startTime >= form.value.endTime) {
    ElMessage.warning('结束时间必须晚于开始时间')
    return
  }
  submitLoading.value = true
  try {
    await createBooking(form.value)
    ElMessage.success('预订成功')
    dialogVisible.value = false
    router.push('/my-bookings')
  } finally {
    submitLoading.value = false
  }
}

onMounted(fetchRooms)
</script>

<style scoped>
.booking-page {
  padding: 20px;
}
.room-card {
  margin-bottom: 16px;
}
.room-info p {
  margin: 8px 0;
  font-size: 14px;
  color: #606266;
}
.room-info .equipment {
  font-size: 12px;
  color: #909399;
}
</style>
