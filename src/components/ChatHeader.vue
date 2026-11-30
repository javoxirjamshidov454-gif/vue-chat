<script setup>
defineProps({ user: { type: Object, required: true } })
</script>

<template>
  <header class="head">
    <div class="ava" :style="{ background: user.color }">{{ user.emoji }}</div>
    <div>
      <div class="name">{{ user.name }}</div>
      <div class="on">Онлайн</div>
    </div>
  </header>
</template>

<style scoped>
.head { background: var(--head); color: #fff; padding: 12px; display: flex; gap: 10px; align-items: center; }
.ava { width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; font-size: 22px; }
.name { font-weight: 600; font-size: 15px; }
.on { font-size: 12px; color: #aaa; }
</style>
