<script setup>
import { ref, watch, nextTick, onMounted } from 'vue'
import MessageBubble from './MessageBubble.vue'

const props = defineProps({
  messages: { type: Array, required: true },
  meId: { type: String, required: true }
})
const emit = defineEmits(['zoom'])

const box = ref(null)
const toBottom = () => nextTick(() => {
  if (box.value) box.value.scrollTop = box.value.scrollHeight
})

watch(() => props.messages.length, toBottom)
onMounted(toBottom)
</script>

<template>
  <div class="msgs" ref="box">
    <p v-if="!messages.length" class="empty">Xabar yozing</p>
    <MessageBubble
      v-for="m in messages"
      :key="m.id"
      :message="m"
      :mine="m.from === meId"
      @zoom="emit('zoom', $event)"
    />
  </div>
</template>

<style scoped>
.msgs {
  flex: 1;
  overflow-y: auto;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  background-image:
    radial-gradient(circle at 20% 30%, rgba(120,130,170,.12) 0 6px, transparent 7px),
    radial-gradient(circle at 70% 70%, rgba(120,130,170,.12) 0 9px, transparent 10px);
  background-size: 70px 70px, 90px 90px;
}
.empty { margin: auto; color: var(--time); font-size: 13px; }
</style>
