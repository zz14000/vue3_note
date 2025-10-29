<template>
  <ul class="news-list">
    <!-- 未截取query参数写法 -->
    <!-- <li>编号：{{ router.query.id }}</li> -->
    <li>编号：{{ query.id }}</li>
    <li>标题：{{ query.title }}</li>
    <li>内容：{{ query.content }}</li>
  </ul>
</template>

<script setup lang="ts" name="About">
  import {toRefs} from 'vue'
  //useRoute本质上式一个hooks,它里面的query存放了通过?拼接在url后的参数
  import {useRoute} from 'vue-router'
  let route = useRoute()
  //从一个响应式数据上截取数据，如果不使用toRefs进行包裹，会丢失响应式，页面上无法更新数据
  let {query} = toRefs(route)


</script>

<style scoped>
  .news-list {
    list-style: none;
    padding-left: 20px;
  }

  .news-list>li {
    line-height: 30px;
  }
</style>