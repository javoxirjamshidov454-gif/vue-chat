<script setup>
import { ref } from 'vue'

const emit = defineEmits(['send'])
const text = ref('')
const fileInput = ref(null)

function sendText() {
  const v = text.value.trim()
  if (!v) return
  emit('send', { text: v })
  text.value = ''
}

function pickImage(e) {
  const file = e.target.files[0]
  e.target.value = ''
  if (!file || !file.type.startsWith('image/')) return
  const reader = new FileReader()
  reader.onload = () => {
    emit('send', { text: text.value.trim(), img: reader.result })
    text.value = ''
  }
  reader.readAsDataURL(file)
}
</script>

<template>
  <div class="bar">
    <input type="text" v-model="text" placeholder="Написать сообщение..." @keydown.enter="sendText" />
    <button type="button" title="Rasm yuborish" @click="fileInput.click()">📷</button>
    <button type="button" title="Yuborish" @click="sendText">➤</button>
    <input ref="fileInput" type="file" accept="image/*" hidden @change="pickImage" />
  </div>
</template>

<style scoped>
.bar { background: var(--head); padding: 10px; display: flex; gap: 8px; align-items: center; }
.bar input[type="text"] { flex: 1; min-width: 0; background: transparent; border: 0; outline: 0; color: #fff; font-size: 14px; }
.bar input::placeholder { color: #c9c9c9; }
.bar button { background: none; border: 0; color: #fff; cursor: pointer; font-size: 20px; padding: 2px 4px; border-radius: 6px; }
.bar button:focus-visible { outline: 2px solid #9bbcff; }
</style>
