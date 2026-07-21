<template>
     <div class="flex flex-row mb-8">
        <div class="flex flex-col">
        <h2 class="text-2xl font-light mb-2">Product Tasks</h2>
        <p>Complete any outstanding tasks below and select <span class="italic">Complete Task</span>. Reflect on each task by leaving a note against each <span class="font-semibold">LO</span>.</p>
        </div>
        <div class="ml-auto flex items-center">
        <button disabled class="h-10 pl-4 pr-2 border rounded-lg text-slate-900 border-slate-500 mr-4 inline-flex items-center justify-center disabled:bg-slate-100 disabled:border-slate-300 disabled:text-slate-400">
            <span>Add Notes</span>
            <Icon class="text-xl" :icon="'circle-plus'" />
        </button>
        <!-- Create a button component for Primary/Secondary/Tertiary -->
        </div>
    </div>
    <TaskCard :data="tasks" @toggle-task="handleTaskToggle" />
    <Toast v-if="changesMade" />
</template>

<script setup lang="ts">
import type { Task } from './TaskCard.vue'

defineProps<{
  tasks: Task[]
}>()

const changesMade = ref(false)
let toastTimer: ReturnType<typeof setTimeout> | null = null

const handleTaskToggle = (task: Task) => {
  task.complete = !task.complete

  // Show the toast
  changesMade.value = true

  // Clear timer
  if (toastTimer) clearTimeout(toastTimer)

  // Hide toast after 3 seconds
  toastTimer = setTimeout(() => {
    changesMade.value = false
  }, 3000)
}
</script>