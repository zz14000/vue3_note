// 定义一个接口，用于限制person对象的具体属性
export interface PersonInter {
  id:string,
  name:string,
  age:number
}

// 一个自定义类型，对接口做了一层封装
// export type Persons = Array<PersonInter>
export type Persons = PersonInter[]