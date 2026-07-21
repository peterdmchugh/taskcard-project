
<template>
  <div class="min-h-screen flex flex-col bg-gray-50">
    <div class="flex-1 flex flex-col md:flex-row">
      <div class="w-full flex flex-row">
        <div class="flex flex-row w-full">
          <div class="flex flex-col w-64 flex-shrink-0 bg-slate-900 p-6 rounded-tr-3xl">            
            <Menu />
          </div>
          <div class="flex flex-col flex-1 p-12">
            <TaskList v-if="tasks" :tasks="tasks"/> 
            <!-- Further work: loading phase -->
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import data from '@/data/taskData.json'

const tasks = ref(data)
</script>
