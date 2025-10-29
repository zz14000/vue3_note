<template>
  <div class="father">
    <h3>父组件</h3>
    <h4>{{ username }}</h4>
    <h4>{{ password }}</h4>
    <!-- v-model用在html标签上 -->
    <!-- <input type="text" v-model="username"> -->
     <!-- v-model底层实现 <HTMLInputElement>断言后面的为HTML输入框元素-->
    <!-- <input type="text" :value="username" @input="username = (<HTMLInputElement>$event.target).value"> -->

    <!-- v-model用在组件标签上 -->
    <!-- <AtguiguInput v-model="username"/> -->
     <!-- 本质写法 -->
    <!-- <AtguiguInput 
      :modelValue="username" 数据到页面的绑定
      @update:modelValue="username = $event"  页面对数据的绑定 update:modelValue是一个事件名，$event是触发事件时传递的数据
    /> -->

    <!-- 修改modelValue，可以在后面自定义名称，UI页接收的数据名和绑定事件的名也要对应的换 -->
    <AtguiguInput v-model:ming="username" v-model:mima="password"/>
  </div>
</template>

<script setup lang="ts" name="Father">
	import { ref } from "vue";
  import AtguiguInput from './AtguiguInput.vue'
  // 数据
  let username = ref('zhansgan')
  let password = ref('123456')
</script>

<style scoped>
.father {
  padding: 20px;
  background-color: rgb(165, 164, 164);
  border-radius: 10px;
}
</style>
