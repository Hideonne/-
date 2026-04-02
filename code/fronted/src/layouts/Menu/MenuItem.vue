<template>
  <template v-if="menuItem.children && menuItem.children.length > 0">
    <el-sub-menu :index="menuItem.path">
      <template #title>
        <img
          v-if="menuItem.icon"
          :src="isActive ? menuItem.activeIcon : menuItem.icon"
          class="menu-icon"
          :alt="menuItem.title"
        />
        <span>{{ menuItem.title }}</span>
      </template>
      <!-- 递归调用自身 -->
      <MenuItem
        v-for="child in menuItem.children"
        :key="child.path"
        :menu-item="child"
        :is-collapse="isCollapse"
        @select="handleSelect"
        :active-path="activePath"
      />
    </el-sub-menu>
  </template>
  <el-menu-item
    v-else
    :index="menuItem.path"
    @click="handleSelect(menuItem.path)"
  >
    <img
      v-if="menuItem.icon"
      :src="isActive ? menuItem.activeIcon : menuItem.icon"
      class="menu-icon"
      :alt="menuItem.title"
    />
    <span>{{ menuItem.title }}</span>
  </el-menu-item>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  menuItem: any
  isCollapse: boolean
  activePath: string
}>()

const emit = defineEmits<{
  select: [key: string]
}>()

const isActive = computed(() => props.menuItem.path === props.activePath)

const handleSelect = (key: string) => {
  emit('select', key)
}
</script>
<style scoped>
.menu-icon {
  width: 20px;
  height: 20px;
  margin-right: 8px;
}
</style>
