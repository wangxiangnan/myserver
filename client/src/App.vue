<script setup lang="ts">
import { ref, onMounted } from 'vue'
import HelloWorld from './components/HelloWorld.vue'

const apiMsg = ref('loading...')
onMounted(async () => {
  try {
    const res = await fetch('/api')
    apiMsg.value = await res.text()
  } catch {
    apiMsg.value = '请求后端失败'
  }
})
</script>

<template>
  <HelloWorld />
  <p>后端返回：{{ apiMsg }}</p>
</template>
