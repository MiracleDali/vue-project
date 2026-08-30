<template>
    <div class="person">
        <h1>情况三 监视 reactive 定义的对象类型数据</h1>
        <h2>姓名:{{ preson.name }}</h2>
        <h2>年龄:{{ preson.age }}</h2>
        <button @click="changeName">修改名字</button>
        <button @click="changeAge">修改年龄</button>
        <button @click="changePreson">修改整个人</button>
        <hr>
        <h2>number:{{ obj.a.b.c }}</h2>
        <button @click="test">修改数字</button>
    </div>
</template>


<script setup lang="ts" name="Person123">
    import {reactive, watch} from "vue"

    // data 数据
    let preson = reactive({
        name: "张三",
        age: 18,
    })

    let obj = reactive({
        a:{
            b:{
                c: 666
            }
        }
    })

    // function 方法
    function changeName() {
        preson.name += '~'
    }
    function changeAge() {
        preson.age += 1
    }
    function changePreson() {
        Object.assign(preson, {name: '王五', age: 20})
    }

    function test() {
        obj.a.b.c += 1
    }

    // watch 监视，情况三：监视 reactive 定义的对象类型数据，默认开启深度监视,且无法关闭
    watch(preson, (newVal, oldVal) => {
        console.log('person 值发生变化了', newVal, oldVal)
    })
    watch(obj, (newVal, oldVal) => {
        console.log('obj 值发生变化了', newVal, oldVal)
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