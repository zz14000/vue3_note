<template>
  <h2 ref="title2">你好</h2>
  <button @click="showLog">测试</button>
  <Person ref="ren" />
</template>

<script lang="ts" setup name="App">
import Person from './components/Person.vue'
import { ref } from 'vue'

let title2 = ref()
let ren = ref()

function showLog() {
  // console.log(title2.value)
  console.log(ren.value)    //拿到的为组件实例，但数据被保护起来了，只能看到它暴露的部分
}
</script>
