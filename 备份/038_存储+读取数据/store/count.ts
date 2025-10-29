import {defineStore} from 'pinia'

//要暴露（写export），函数第一个参数为分类id，第二个参数为存储结构
export const useCountStore = defineStore('count',{
  // 真正存储数据的地方
  state(){
    return {
      sum:6
    }
  }
})