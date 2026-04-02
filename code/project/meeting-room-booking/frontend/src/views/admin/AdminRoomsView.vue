<template>
  <div class="admin-rooms">
    <div class="header-row">
      <h2>会议室管理</h2>
      <el-button type="primary" @click="openDialog()">新增会议室</el-button>
    </div>

    <el-row :gutter="16" v-loading="loading">
      <el-col :span="6" v-for="room in rooms" :key="room.id">
        <el-card class="room-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <span>{{ room.name }}</span>
              <el-tag :type="room.status === 'ACTIVE' ? 'success' : 'info'" size="small">
                {{ room.status === 'ACTIVE' ? '可用' : '维护' }}
              </el-tag>
            </div>
          </template>
          <div class="room-info">
            <p><el-icon><Location /></el-icon> {{ room.location || '-' }}</p>
            <p><el-icon><User /></el-icon> 容纳 {{ room.capacity }} 人</p>
            <p class="equipment" v-if="room.equipment">{{ room.equipment }}</p>
          </div>
          <template #footer>
            <el-button type="primary" link @click="openDialog(room)">编辑</el-button>
            <el-button type="danger" link @click="handleDelete(room)">删除</el-button>
          </template>
        </el-card>
      </el-col>
    </el-row>

    <el-dialog
      v-model="dialogVisible"
      :title="editingId ? '编辑会议室' : '新增会议室'"
      width="500px"
      @close="resetForm"
    >
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="名称" prop="name">
          <el-input v-model="form.name" placeholder="会议室名称" />
        </el-form-item>
        <el-form-item label="位置" prop="location">
          <el-input v-model="form.location" placeholder="如：3楼东区" />
        </el-form-item>
        <el-form-item label="容纳人数" prop="capacity">
          <el-input-number v-model="form.capacity" :min="1" :max="500" />
        </el-form-item>
        <el-form-item label="设备" prop="equipment">
          <el-input v-model="form.equipment" type="textarea" placeholder="如：投影仪、白板" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="form.status" placeholder="请选择">
            <el-option label="可用" value="ACTIVE" />
            <el-option label="维护中" value="MAINTENANCE" />
          </el-select>
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input v-model="form.description" type="textarea" placeholder="会议室描述" />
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
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import { Location, User } from '@element-plus/icons-vue'
import {
  getAdminRooms,
  createRoom,
  updateRoom,
  deleteRoom,
  type MeetingRoom,
  type MeetingRoomForm
} from '@/api/room'

const rooms = ref<MeetingRoom[]>([])
const loading = ref(false)
const dialogVisible = ref(false)
const editingId = ref<number | null>(null)
const formRef = ref<FormInstance>()
const submitLoading = ref(false)

const form = ref<MeetingRoomForm>({
  name: '',
  location: '',
  capacity: 10,
  equipment: '',
  status: 'ACTIVE',
  description: ''
})

const rules: FormRules = {
  name: [{ required: true, message: '请输入会议室名称', trigger: 'blur' }],
  capacity: [{ required: true, message: '请输入容纳人数', trigger: 'blur' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }]
}

async function fetchRooms() {
  loading.value = true
  try {
    rooms.value = await getAdminRooms()
  } finally {
    loading.value = false
  }
}

function openDialog(room?: MeetingRoom) {
  editingId.value = room ? room.id : null
  if (room) {
    form.value = {
      name: room.name,
      location: room.location || '',
      capacity: room.capacity,
      equipment: room.equipment || '',
      status: room.status,
      description: room.description || ''
    }
  } else {
    resetForm()
  }
  dialogVisible.value = true
}

function resetForm() {
  form.value = {
    name: '',
    location: '',
    capacity: 10,
    equipment: '',
    status: 'ACTIVE',
    description: ''
  }
  editingId.value = null
}

async function handleSubmit() {
  try {
    await formRef.value?.validate()
  } catch {
    return
  }
  submitLoading.value = true
  try {
    if (editingId.value) {
      await updateRoom(editingId.value, form.value)
      ElMessage.success('更新成功')
    } else {
      await createRoom(form.value)
      ElMessage.success('新增成功')
    }
    dialogVisible.value = false
    fetchRooms()
  } finally {
    submitLoading.value = false
  }
}

function handleDelete(room: MeetingRoom) {
  ElMessageBox.confirm(`确定要删除会议室「${room.name}」吗？`, '删除确认', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await deleteRoom(room.id)
      ElMessage.success('删除成功')
      fetchRooms()
    } catch {
      // 错误已由 request 拦截器处理
    }
  }).catch(() => {})
}

onMounted(fetchRooms)
</script>

<style scoped>
.admin-rooms {
  padding: 20px;
}
.header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.room-card {
  margin-bottom: 16px;
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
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
