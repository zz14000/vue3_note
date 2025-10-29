<template>
  <!-- 
      v-if 值为假，组件销毁
      v-show 值为假，组件隐藏，
  -->
  <Person v-if="isShow"/>
</template>

<script lang="ts" setup name="App">
  import Person from './components/Person.vue'
  import {ref,onMounted} from 'vue'

  let isShow = ref(true)

  // 挂载完毕
  onMounted(()=>{
    console.log('父---挂载完毕')
  })

// 子组件先于父组件挂载，根组件app.vue最后挂载
</script>
