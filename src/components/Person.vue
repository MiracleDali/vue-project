<template>
    <div class="person">
        ？？？
    </div>
</template>


<script lang="ts" setup name="Person123">
    // 引入 在 types/index.ts 中定义的 PersonInter 接口
    // @/ 路径表示 src 目录
    import {type PersonInter, type Persons_1, getPerson} from '@/types'

    // 类型为 PersonInter
    let person: PersonInter = {id: 'id_1', name: '张三', age: 18}

    // 类型为 Array<PersonInter> <> 泛型
    let personList:Persons_1 = [
        {id: 'id_1', name: '张三', age: 18},
        {id: 'id_2', name: '李四', age: 19},
        {id: 'id_3', name: '王五', age: 20},
    ]

    // function
    let person2: PersonInter = getPerson('id_2')
    console.log(person2)

</script>


<style scoped>
    .person {
        background-color: skyblue;
        box-shadow: 0 0 10px;
        border-radius: 10px;
        padding: 20px;
    }
    button {
        margin-left: 5px;
    }
    li {
        font-size: 20px;
    }
</style>