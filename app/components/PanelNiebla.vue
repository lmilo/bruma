<script setup lang="ts">
withDefaults(defineProps<{ padding?: 'sm' | 'md' | 'lg' }>(), { padding: 'md' })
</script>

<template>
  <div
    class="panel-niebla"
    :class="{ 'p-4': padding === 'sm', 'p-6': padding === 'md', 'p-8': padding === 'lg' }"
  >
    <slot />
  </div>
</template>
