<template>
  <div class="talk">
    <button @click="getLoveTalk">获取一句土味情话</button>
    <ul>
      <li v-for="talk in talkList" :key="talk.id">{{talk.title}}</li>
    </ul>
  </div>
</template>

<script setup lang="ts" name="LoveTalk">
  import {reactive} from 'vue'
  import axios from "axios";      //默认导出
  import {nanoid} from 'nanoid'   //命名导出  
  // 数据
  let talkList = reactive([
    {id:'ftrfasdf01',title:'今天你有点怪，哪里怪？怪好看的！'},
    {id:'ftrfasdf02',title:'草莓、蓝莓、蔓越莓，今天想我了没？'},
    {id:'ftrfasdf03',title:'心里给你留了一块地，我的死心塌地'}
  ])
  // 方法
  async function getLoveTalk(){

    /**
     * 原始写法
     * let {result} = await axios.get
     * let obj = {id:nanoid(),title:result.data.content}
     * 
     * 直接取出data,从右边解构出data
     * let {data} = await axios.get
     * let obj = {id:nanoid(),title:data.content}
     * 
     * 再次解构,从data中解构出content
     * let {data:{content}} = await axios.get
     * let obj = {id:nanoid(),title:content}
     * 
     * 把解构出的content重命名为title
     * let {data:{content:title}} = await axios.get
     * let obj = {id:nanoid(),title}
     */

    // 发请求，下面这行的写法是：连续解构赋值+重命名
    let {data:{content:title}} = await axios.get('https://api.uomg.com/api/rand.qinghua?format=json')
    // 把请求回来的字符串，包装成一个对象
    let obj = {id:nanoid(),title}     //生成一个对象，id使用nanoid库生成，title为请求的网页资源
    // 放到数组中
    talkList.unshift(obj)
  }
</script>

<style scoped>
  .talk {
    background-color: orange;
    padding: 10px;
    border-radius: 10px;
    box-shadow: 0 0 10px;
  }
</style>