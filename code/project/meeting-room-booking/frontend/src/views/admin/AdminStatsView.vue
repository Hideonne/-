<template>
  <div class="admin-stats">
    <h2>统计报表</h2>
    <el-row :gutter="20" v-loading="loading">
      <el-col :span="12">
        <el-card class="chart-card">
          <template #header>会议室使用率</template>
          <div ref="usageChartRef" class="chart"></div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card class="chart-card">
          <template #header>预订趋势</template>
          <div ref="trendChartRef" class="chart"></div>
        </el-card>
      </el-col>
      <el-col :span="12" style="margin-top: 20px">
        <el-card class="chart-card">
          <template #header>热门会议室</template>
          <div ref="popularChartRef" class="chart"></div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'
import { getUsage, getTrend, getPopular } from '@/api/stats'

const loading = ref(false)
const usageChartRef = ref<HTMLElement>()
const trendChartRef = ref<HTMLElement>()
const popularChartRef = ref<HTMLElement>()

let usageChart: echarts.ECharts | null = null
let trendChart: echarts.ECharts | null = null
let popularChart: echarts.ECharts | null = null

async function fetchData() {
  loading.value = true
  try {
    const [usage, trend, popular] = await Promise.all([
      getUsage(),
      getTrend({ days: 7 }),
      getPopular({ limit: 10 })
    ])
    renderUsage(usage)
    renderTrend(trend)
    renderPopular(popular)
  } finally {
    loading.value = false
  }
}

function renderUsage(data: Array<{ roomName: string; count: number }>) {
  if (!usageChartRef.value) return
  if (!usageChart) usageChart = echarts.init(usageChartRef.value)
  usageChart.setOption({
    tooltip: { trigger: 'item' },
    legend: { orient: 'vertical', left: 'left' },
    series: [{
      type: 'pie',
      radius: '60%',
      data: data.map((d) => ({ name: d.roomName, value: d.count })),
      emphasis: { itemStyle: { shadowBlur: 10, shadowOffsetX: 0, shadowColor: 'rgba(0,0,0,0.2)' } }
    }]
  })
}

function renderTrend(data: Array<{ date: string; count: number }>) {
  if (!trendChartRef.value) return
  if (!trendChart) trendChart = echarts.init(trendChartRef.value)
  trendChart.setOption({
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: data.map((d) => d.date) },
    yAxis: { type: 'value', name: '预订数' },
    series: [{ type: 'line', data: data.map((d) => d.count), smooth: true }]
  })
}

function renderPopular(data: Array<{ roomName: string; count: number }>) {
  if (!popularChartRef.value) return
  if (!popularChart) popularChart = echarts.init(popularChartRef.value)
  popularChart.setOption({
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: data.map((d) => d.roomName) },
    yAxis: { type: 'value', name: '预订次数' },
    series: [{ type: 'bar', data: data.map((d) => d.count) }]
  })
}

onMounted(() => {
  fetchData()
  window.addEventListener('resize', () => {
    usageChart?.resize()
    trendChart?.resize()
    popularChart?.resize()
  })
})
</script>

<style scoped>
.admin-stats {
  padding: 20px;
}
.chart-card {
  margin-bottom: 0;
}
.chart {
  height: 300px;
}
</style>
