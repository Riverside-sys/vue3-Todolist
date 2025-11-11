<template>
  <main>
    <header>
      <img src="./assets/todo-logo.svg" alt="todo-logo">
      <h1>Hello Todo World</h1>
    </header>

    <!-- filter -->
    <nav class="filter">
      <button @click="filter = 'all'">All tasks</button>
      <button @click="filter = 'favs'">Favorites</button>
    </nav>

    <!-- loading -->
    <div class="loading" v-if="loading">Loading tasks...</div>

    <!-- new Task form -->
    <div class="new-task-form">
      <TaskForm />
    </div>

    <!-- task list -->
    <div class="task-list" v-if="filter === 'all'">
      <p>All tasks</p>
      <p>You have {{ totalCount }} tasks left to do</p>
      <div v-for="task in tasks" :key="task.id">
        <TaskDetails :task="task" />
      </div>
    </div>

    <div class="task-list" v-if="filter === 'favs'">
      <p>Favorites tasks</p>
      <p>You have {{ favCount }} tasks left to do</p>
      <div v-for="task in favs" :key="task.id">
        <TaskDetails :task="task" />
      </div>
    </div>

    <button class="reset-button" @click="taskStore.resetStore">reset state</button>

  </main>
</template>

<script setup lang='ts'>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'

import { useTaskStore } from '@/store/TaskStore'
import TaskForm from './components/TaskForm.vue'
import TaskDetails from './components/TaskDetails.vue'

const taskStore = useTaskStore()
const { tasks, loading, favs, totalCount, favCount } = storeToRefs(taskStore)
// 发送网络请求
taskStore.getTasks()
const filter = ref('all')

</script>