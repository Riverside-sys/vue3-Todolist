<template>
  <form @submit.prevent="handleSubmit">
    <input type="text" placeholder="I need to ..." v-model="newTask">
    <button>Add Task</button>
  </form>
</template>

<script setup lang='ts'>
import { ref } from 'vue'

import { useTaskStore } from '@/store/TaskStore'

const taskStore = useTaskStore()
const newTask = ref('')

const handleSubmit = () => {
  if (!newTask.value.trim()) return
  taskStore.addTask(newTask.value)
  newTask.value = ''
}
</script>