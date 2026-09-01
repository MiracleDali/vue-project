<template>
    <div class="person">
        <ul>
            <li v-for="p in list" :key="p.id">
                {{p.id}}: {{p.name}} -- {{p.age}}
            </li>
        </ul>
    </div>
</template>


<script lang="ts" setup name="Person123">
    import {type Persons_1} from '@/types'

    // 接收list 并将参 赋给 x
    // let x = defineProps(['list'])

    // 接收list 加 限制类型
    // let y = defineProps<{list: Persons_1}>()
    // console.log(y.list)

    // 接收list 加 限制类型 加 限制必要性表示可选参数 加 默认值
    // withDefaults 设置默认值
    // defineProps 接收参数
    // list? 表示可选参数 主要是这里的 ？号
    // Persons_1 限制类型
    withDefaults(defineProps<{list?: Persons_1}>(), {
        list: () => [{id: '1', name: '刘亦菲', age: 18}]
    })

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