<template>
  <div class="person">
    <!-- 
			Vue中有2种数据绑定的方式：
					1.单向绑定(v-bind)：数据只能从data流向页面。v-bind:简写为:
					2.双向绑定(v-model)：数据不仅能从data流向页面，还可以从页面流向data。
						备注：
								1.双向绑定一般都应用在表单类元素上（如：input、select等）
								2.v-model:value 可以简写为 v-model，因为v-model默认收集的就是value值。
		 -->
    <ul>
      <li
        v-for="p in list"
        :key="p.id"
      >
        {{ p.name }} -- {{ p.age }}
      </li>
    </ul>
  </div>
</template>

<script lang="ts" setup name="Person">
import { withDefaults } from 'vue'
import { defineProps } from 'vue'
import { type Persons } from '../types'

// 只接收list,函数列表参数要与父组件传值时写的属性名一致
// defineProps(['list'])

// 接收list + 限制类型
// defineProps<{list:Persons}>()

//  接收list + 限制类型 + 限制必要性（list后面加的?表示可传可不传） + 指定默认值
withDefaults(defineProps<{ list?: Persons }>(), {
  list: () => [{ id: 'ausydgyu01', name: '康师傅·王麻子·特仑苏', age: 19 }] 
})


// 接收list，同时将props保存起来
/* let x = defineProps(['list'])
console.log(x.list) */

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