<template>
  <p class="text-md font-light italic ml-auto pr-4">
    {{ completedCount }} / {{ data.length }} <span>tasks completed</span>
  </p>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-10">
    <div 
      v-for="task in data" 
      :key="task.id" 
      :class="{ 'border-green-500': task.complete }"       
      class="flex flex-col h-full w-full justify-start relative border rounded-xl shadow-md bg-white px-10 py-10"
    >   
      <div class="flex flex-row justify-between">
        <p v-if="task.id" class="text-2xl font-medium -top-4 relative">{{ task.id }}</p>
        <Icon
          v-if="task.complete"
          class="absolute top-4 right-2 text-2xl text-green-500"
          icon="circle-check"
        />
      </div>
      <div class="py-4 mb-4">
        <p v-if="task.title" class="font-semibold text-lg mb-2 w-full">Learning Objective:</p>
        <p v-if="task.title" class="font-normal text-md mb-6">{{ task.title }}</p>

        <p v-if="task.task" class="font-semibold text-lg mb-2 w-full">Task Objective:</p>
        <p v-if="task.task" class="text-md mb-12">{{ task.task }}</p>

        <p v-if="task.text" class="font-semibold text-lg mb-2 w-full">Auto-Evaluation</p>
        <p v-if="task.complete" class="text-sm mb-2">{{ task.text }}</p>
        
        <p v-if="task.complete" class="text-sm mb-2"><span class="italic font-light">Would you like to try again?</span></p>
        <p v-else class="text-sm italic mb-2">Complete the learning object to recieve the results...</p>
        <!-- Add some cool AI familiar animation -->
      </div>
      <button 
        class="mt-auto px-4 py-2 border rounded-lg ml-auto hover:bg-slate-50 transition-colors"
        @click="toggleTask(task)"
      >
        {{ task.complete ? 'Reopen Task' : 'Complete Task' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

// Could use Pinia in a store/tasks to define the store once so its available everywhere

export interface Task {
  id: string
  title?: string
  task?: string
  text?: string
  complete: boolean
}

const props = defineProps<{
  data: Task[]
}>()

const completedCount = computed(() => 
  props.data.filter(task => task.complete).length
)

const emit = defineEmits<{
  (e: 'toggle-task', task: Task): void
}>()

const toggleTask = (task: Task) => {
  emit('toggle-task', task)
}
</script>