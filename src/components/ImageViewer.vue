<script setup>
defineProps({ src: { type: String, default: null } })
const emit = defineEmits(['close'])
</script>

<template>
  <div v-if="src" class="zoom" @click="emit('close')">
    <img :src="src" alt="Rasm" />
  </div>
</template>

<style scoped>
.zoom { position: fixed; inset: 0; background: rgba(0,0,0,.8); display: grid; place-items: center; z-index: 9; }
.zoom img { max-width: 92vw; max-height: 88vh; border-radius: 8px; }
</style>
