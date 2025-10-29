<template>
  <div class="person">
    <h1>中国</h1>
    <h2 ref="title2">北京</h2>
    <h3>尚硅谷</h3>
    <button @click="showLog">点我输出h2这个元素</button>
  </div>
</template>

<script lang="ts" setup name="Person">
import { ref } from 'vue'

// 创建一个title2，用于存储ref标记的内容，
// 类似于局部变量，如果还使用原来的id标记，且在使用这个组件的根组件app.vue的前面也有相同id名标记的标签，
// 会导致此组件person.vue的id失效，打印出来的信息为app.vue中绑定id为title2的标签的值
let title2 = ref()
let a = ref(0)
let b = ref(1)
let c = ref(2)

function showLog() {
  console.log(title2.value)
}

defineExpose({ a, b, c })       //指明哪些数据可以暴露给父组件看
</script>

<style scoped>
.person {
  background-color: skyblue;
  box-shadow: 0 0 10px;
  border-radius: 10px;
  padding: 20px;
}

button {
  margin: 0 5px;
}

li {
  font-size: 20px;
}
</style>