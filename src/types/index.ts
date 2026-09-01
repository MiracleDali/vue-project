// 定义一个接口，用于限制person对象的具体属性
export interface PersonInter {
    id: string,
    name: string,
    age: number,
    x?: number,
}

// 一个自定义类型 泛型
// 两种写法都行
export type Persons_1 = Array<PersonInter>
export type Persons_2 = PersonInter[]


// function
export function getPerson(id: string): PersonInter {
    return {
        id: id,
        name: '张三33333',
        age: 18,
    }
}