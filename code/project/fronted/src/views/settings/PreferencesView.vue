<template>
  <el-card shadow="hover">
    <template #header>
      <div class="card-header">
        <span>Preferences</span>
      </div>
    </template>
    <div class="card-content">
      <el-form :model="form" label-width="120px">
        <el-form-item label="Theme">
          <el-radio-group v-model="form.theme">
            <el-radio label="light">Light</el-radio>
            <el-radio label="dark">Dark</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="Language">
          <el-select v-model="form.language" placeholder="Select language">
            <el-option label="English" value="en" />
            <el-option label="中文" value="zh" />
          </el-select>
        </el-form-item>
        <el-form-item label="Notifications">
          <el-switch v-model="form.notifications" />
        </el-form-item>
        <el-form-item label="Auto-save">
          <el-switch v-model="form.autoSave" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="savePreferences">Save</el-button>
          <el-button @click="resetForm">Reset</el-button>
        </el-form-item>
      </el-form>
    </div>
  </el-card>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const form = ref({
  theme: 'light',
  language: 'en',
  notifications: true,
  autoSave: true,
})

const savePreferences = () => {
  ElMessage.success('Preferences saved successfully!')
}

const resetForm = () => {
  form.value = {
    theme: 'light',
    language: 'en',
    notifications: true,
    autoSave: true,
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

.el-form-item {
  margin-bottom: 1.5rem;
}
</style>
