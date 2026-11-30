<script setup>
import { ref } from 'vue'
import ChatPanel from './components/ChatPanel.vue'
import ImageViewer from './components/ImageViewer.vue'
import { nowTime } from './utils/time'

const users = [
  { id: 'a', name: 'Odil', emoji: '🧔', color: '#6fd0c8' },
  { id: 'e', name: 'Alisa', emoji: '👧', color: '#ffffff' }
]

const messages = ref([
  { id: 1, from: 'e', text: 'Привет. Как дела?\nГде ты изучаешь программирование?', time: '12:21' },
  { id: 2, from: 'a', text: 'Привет. Нормально. Как у тебя дела? Я учусь в учебном центре PROWEB', time: '12:41' }
])

const bigImage = ref(null)
let nextId = 3

function send(payload) {
  messages.value.push({ id: nextId++, time: nowTime(), ...payload })
}
</script>

<template>
  <div class="wrap">
    <ChatPanel
      v-for="user in users"
      :key="user.id"
      :me="user"
      :other="users.find(u => u.id !== user.id)"
      :messages="messages"
      @send="send"
      @zoom="bigImage = $event"
    />
  </div>
  <ImageViewer :src="bigImage" @close="bigImage = null" />
</template>

<style scoped>
.wrap {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
  padding: 16px;
}
</style>
