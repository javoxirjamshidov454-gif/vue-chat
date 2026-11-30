<script setup>
defineProps({
  message: { type: Object, required: true },
  mine: { type: Boolean, default: false }
})
const emit = defineEmits(['zoom'])
</script>

<template>
  <div class="row" :class="{ me: mine }">
    <div class="bub">
      <img v-if="message.img" :src="message.img" alt="Rasm" @click="emit('zoom', message.img)" />
      <span v-if="message.text">{{ message.text }}</span>
    </div>
    <span class="t">{{ message.time }}</span>
  </div>
</template>

<style scoped>
.row { display: flex; align-items: flex-end; gap: 6px; }
.row.me { flex-direction: row-reverse; }
.bub {
  max-width: 78%;
  padding: 6px 10px;
  border-radius: 10px;
  font-size: 14px;
  line-height: 1.35;
  background: var(--theirs);
  white-space: pre-wrap;
  word-break: break-word;
}
.me .bub { background: var(--mine); }
.bub img { display: block; max-width: 100%; border-radius: 8px; margin-bottom: 4px; cursor: zoom-in; }
.t { font-size: 11px; color: var(--time); flex: none; }
</style>
