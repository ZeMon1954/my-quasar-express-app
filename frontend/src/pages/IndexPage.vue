<template>
  <q-page padding>
    <!-- API Status Banner -->
    <q-banner v-if="apiStatus" class="bg-positive text-white q-mb-md" rounded>
      <template v-slot:avatar>
        <q-icon name="check_circle" />
      </template>
      {{ apiStatus.message }}
      <template v-slot:action>
        <q-badge color="white" text-color="positive">
          {{ new Date(apiStatus.timestamp).toLocaleString() }}
        </q-badge>
      </template>
    </q-banner>

    <div class="text-h4 q-mb-md">Task List (Express + Prisma + Supabase)</div>

    <div class="q-mb-md row items-center q-gutter-sm">
      <q-btn color="primary" icon="refresh" label="Reload Tasks" :loading="loading" @click="fetchTasks" />
      <q-badge v-if="tasks.length > 0" color="green">{{ tasks.length }} tasks</q-badge>
      <span v-if="errorMessage" class="text-negative">{{ errorMessage }}</span>
    </div>

    <q-spinner v-if="loading" color="primary" size="2em" />

    <div v-else>
      <div v-if="tasks.length === 0" class="text-grey">
        ยังไม่มีงานในระบบ
      </div>
      <q-list v-else bordered separator>
        <q-item v-for="task in tasks" :key="task.id">
          <q-item-section>
            <q-item-label>{{ task.title }}</q-item-label>
            <q-item-label caption>{{ task.description }}</q-item-label>
          </q-item-section>
          <q-item-section side>
            <q-item-label caption>{{ new Date(task.createdAt).toLocaleString() }}</q-item-label>
            <q-badge :color="task.completed ? 'green' : 'orange'">
              {{ task.completed ? 'เสร็จแล้ว' : 'กำลังดำเนินการ' }}
            </q-badge>
          </q-item-section>
        </q-item>
      </q-list>
    </div>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

// ดึงค่า URL จาก config (Vite ใช้ import.meta.env)
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const tasks = ref([])
const loading = ref(false)
const errorMessage = ref('')
const apiStatus = ref(null)

// ดึงสถานะ API จาก root endpoint
const fetchApiStatus = async () => {
  try {
    const res = await axios.get(API_URL + '/')
    apiStatus.value = res.data
  } catch (err) {
    console.error('API Status Error:', err)
  }
}

const fetchTasks = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    // เรียกใช้ API /api/tasks
    const res = await axios.get(API_URL + '/api/tasks')
    tasks.value = res.data.data
  } catch (err) {
    console.error('API Error:', err)
    errorMessage.value = 'โหลดงานไม่สำเร็จ'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchApiStatus()
  fetchTasks()
})
</script>
