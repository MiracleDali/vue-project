<template>
    <!-- html -->
    <Person a="aaa" :list="personList"/>
</template>


<script lang="ts" setup name="App">
    // JS 或 TS
    import Person from './components/Person.vue'
    import { reactive } from 'vue'
    import {type Persons_1} from '@/types'

    let personList = reactive<Persons_1>([
        {id: '1', name: '张三', age: 18},
        {id: '2', name: '李四', age: 18},
        {id: '3', name: '王五', age: 18}
    ])
</script>


<style>
    /* 样式 */
</style>