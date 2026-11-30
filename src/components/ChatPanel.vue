<script setup>
import ChatHeader from './ChatHeader.vue'
import MessageList from './MessageList.vue'
import ChatInput from './ChatInput.vue'

const props = defineProps({
  me: { type: Object, required: true },
  other: { type: Object, required: true },
  messages: { type: Array, required: true }
})
const emit = defineEmits(['send', 'zoom'])

function onSend({ text, img }) {
  emit('send', { from: props.me.id, text, img })
}
</script>

<template>
  <section class="phone">
    <ChatHeader :user="other" />
    <MessageList :messages="messages" :me-id="me.id" @zoom="emit('zoom', $event)" />
    <ChatInput @send="onSend" />
  </section>
</template>

<style scoped>
.phone {
  width: 300px;
  height: 560px;
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  overflow: hidden;
  background: var(--panel);
}
</style>
