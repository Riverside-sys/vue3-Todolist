<template>
  <div class="task">
    <h3>{{ task.title }}</h3>
    <div class="icons">
      <div class="delete" @click="taskStore.deleteTask(task.id)">
        <span class="material-symbols-outlined">
          <Delete style="width: 1em; height: 1em;" />
        </span>
      </div>

      <div class="favorite">
        <span class="material-symbols-outlined" @click="taskStore.toggleFav(task.id)">
          <StarFilled :style="{
            width: '1em',
            height: '1em',
            color: task.isFav ? 'rgb(255, 216,89) ' : ''
          }" />
        </span>
      </div>

    </div>
  </div>
</template>

<script setup lang='ts'>
import { useTaskStore } from '@/store/TaskStore'
import type { Task } from '@/store/type'

defineProps<{ task: Task }>()
const taskStore = useTaskStore()
</script>