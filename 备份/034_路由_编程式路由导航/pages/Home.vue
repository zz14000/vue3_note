<template>
  <div class="home">
    <img src="http://www.atguigu.com/images/index_new/logo.png" alt="">
  </div>
</template>

<script setup lang="ts" name="Home">
  import {onMounted} from 'vue'
  import {useRouter} from 'vue-router'

  //注意此时调用的是useRouter，获得的是【路由器】，不是一个路由
  const router = useRouter()

  /* onMounted(()=>{
    setTimeout(()=>{
      router.push('/news')
    },3000)
  }) */
</script>

<style scoped>
  .home {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;
  }
</style>