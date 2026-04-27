<template>
  <el-card shadow="hover">
    <template #header>
      <div class="card-header">
        <span>Profile Settings</span>
      </div>
    </template>
    <div class="card-content">
      <el-form :model="form" label-width="120px">
        <el-form-item label="Username">
          <el-input v-model="form.username" placeholder="Enter your username" />
        </el-form-item>
        <el-form-item label="Email">
          <el-input
            v-model="form.email"
            type="email"
            placeholder="Enter your email"
          />
        </el-form-item>
        <el-form-item label="Avatar">
          <el-upload
            class="avatar-uploader"
            action="#"
            :show-file-list="false"
            :on-success="handleAvatarSuccess"
            :before-upload="beforeAvatarUpload"
          >
            <img v-if="form.avatar" :src="form.avatar" class="avatar" />
            <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
          </el-upload>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="saveProfile">Save</el-button>
          <el-button @click="resetForm">Reset</el-button>
        </el-form-item>
      </el-form>
    </div>
  </el-card>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'

const form = ref({
  username: 'user',
  email: 'user@example.com',
  avatar: '',
})

const handleAvatarSuccess = (_response: any, uploadFile: any) => {
  form.value.avatar = URL.createObjectURL(uploadFile.raw)
}

const beforeAvatarUpload = (file: any) => {
  const isJPG = file.type === 'image/jpeg'
  const isPNG = file.type === 'image/png'
  const isLt2M = file.size / 1024 / 1024 < 2

  if (!isJPG && !isPNG) {
    ElMessage.error('You can only upload JPG/PNG file!')
  }
  if (!isLt2M) {
    ElMessage.error('Image must be less than 2MB!')
  }
  return (isJPG || isPNG) && isLt2M
}

const saveProfile = () => {
  ElMessage.success('Profile saved successfully!')
}

const resetForm = () => {
  form.value = {
    username: 'user',
    email: 'user@example.com',
    avatar: '',
  }
}
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-content {
  padding: 1rem 0;
}

.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: border-color 0.3s;
}

.avatar-uploader .el-upload:hover {
  border-color: #409eff;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  line-height: 178px;
  text-align: center;
}

.avatar {
  width: 178px;
  height: 178px;
  display: block;
}
</style>
