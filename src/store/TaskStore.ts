import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import axios from 'axios'
import { nanoid } from 'nanoid'

import type { Task } from './type'

export const useTaskStore = defineStore('taskStore', () => {
  // state
  const tasks = ref<Task[]>([])
  const loading = ref<boolean>(false)

  // getters
  const favs = computed(() => tasks.value.filter(t => t.isFav))
  const favCount = computed(() => favs.value.length)
  const totalCount = computed(() => tasks.value.length)

  // actions
  async function getTasks() {
    loading.value = true
    const res = await axios.get('http://localhost:5173/data/db.json')

    tasks.value = res.data.tasks
    loading.value = false
  }

  function addTask(task: any) {
    const newTask = {
      id: nanoid(),
      title: task,
      isFav: false
    }
    tasks.value.unshift(newTask)
  }

  function deleteTask(id: number | string) {
    tasks.value = tasks.value.filter(t => t.id !== id)
  }

  function toggleFav(id: number | string) {
    const task = tasks.value.find(t => t.id === id)
    if (task) {
      task.isFav = !task.isFav
    }
  }

  function resetStore() {
    tasks.value = []
  }

  return {
    tasks,
    loading,
    totalCount,
    favCount,
    favs,
    getTasks,
    addTask,
    deleteTask,
    toggleFav,
    resetStore
  }
})