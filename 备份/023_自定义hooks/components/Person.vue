<template>
  <div class="person">
    <h2>当前求和为：{{ sum }}，放大10倍后：{{ bigSum }}</h2>
    <button @click="add">点我sum+1</button>
    <hr>
    <img
      v-for="(dog, index) in dogList"
      :src="dog"
      :key="index"
    >
    <br>
    <button @click="getDog">再来一只小狗</button>
  </div>
</template>

<script lang="ts" setup name="Person">
//引入，取值，智能对应容器里的位置
import useSum from '@/hooks/useSum'
import useDog from '@/hooks/useDog'

//取useSum,useDog文件暴露出来的东西
const { sum, add, bigSum } = useSum()
const { dogList, getDog } = useDog()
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

img {
  height: 100px;
  margin-right: 10px;
}
</style>