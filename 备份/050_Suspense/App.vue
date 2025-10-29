<template>
  <div class="app">
    <h2>我是App组件</h2>
    <!-- 当子组件发送异步请求时，卡住了，但页面上要显示内容时使用 -->
    <Suspense>
      <template v-slot:default>
        <Child />
      </template>
      <!-- <template v-slot:fallback> -->
      <!-- <h2>加载中......</h2> -->
      <!-- </template> -->
    </Suspense>
  </div>
</template>

<script setup lang="ts" name="App">
import { Suspense } from 'vue'
import Child from './Child.vue'
</script>

<style>
.app {
  background-color: #ddd;
  border-radius: 10px;
  padding: 10px;
  box-shadow: 0 0 10px;
}
</style>