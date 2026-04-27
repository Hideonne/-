<template>
  <div class="about">
    <h1>About Page</h1>
    <el-card shadow="hover">
      <template #header>
        <div class="card-header">
          <span>About Element Plus</span>
        </div>
      </template>
      <div class="card-content">
        <p>This is the about page.</p>
        <el-descriptions title="Element Plus Features" :column="2">
          <el-descriptions-item label="Component Library">
            <el-tag type="success">Vue 3</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="Design System">
            <el-tag type="primary">Modern</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="Icons">
            <el-tag type="warning">Built-in</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="TypeScript">
            <el-tag type="info">Full Support</el-tag>
          </el-descriptions-item>
        </el-descriptions>
        <el-divider></el-divider>
        <router-link to="/">
          <el-button type="primary">Go to Home</el-button>
        </router-link>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
// About view component
</script>

<style scoped>
.about {
  padding: 2rem;
}

h1 {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-content {
  padding: 1rem 0;
}

.el-descriptions {
  margin: 1rem 0;
}

.el-tag {
  margin-right: 0.5rem;
}
</style>
