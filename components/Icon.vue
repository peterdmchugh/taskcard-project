<template>
    <fa-icon 
        :icon="icon" 
        class="text-4xl p-2 rounded-full flex items-center justify-center"        
        :class="complete ? 'text-green-500' : 'text-gray-400'"    />
</template>

<script setup lang="ts">
    interface Props {
    icon: string
    complete?: boolean
    }

    withDefaults(defineProps<Props>(), {
    complete: false
    })
</script>