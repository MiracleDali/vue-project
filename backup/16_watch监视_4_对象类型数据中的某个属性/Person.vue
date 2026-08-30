<template>
    <div class="person">
        <h2>姓名:{{ persion.name }}</h2>
        <h2>年龄:{{ persion.age }}</h2>
        <h2>车:{{ persion.car.c1 }}, {{ persion.car.c2 }}</h2>

        <button @click="changeName">修改姓名</button>
        <button @click="changeAge">修改年龄</button>
        <button @click="changeCar1">修改第一台车</button>
        <button @click="changeCar2">修改第二台车</button>
        <button @click="changeCar">修改整个车</button>
    </div>
</template>


<script setup lang="ts" name="Person123">
    import {reactive, watch} from 'vue'

    // 定义数据
    let persion = reactive({
        name: "张三",
        age: 18,
        car: {
            c1: "奔驰",
            c2: "宝马",
        }
    })

    // 定义方法
    function changeName() {
        persion.name += '~'
    }
    function changeAge() {
        persion.age += 1
    }
    function changeCar1() {
        persion.car.c1 = "保时捷"
    }
    function changeCar2() {
        persion.car.c2 = "法拉利"
    }
    function changeCar() {
        persion.car = {
            c1: "夏利",
            c2: "五菱",
        }
    }

    // 监视，情况四：监视响应式对象中的某个属性，且该属性是基本类型的，要写成函数式
    watch(() => persion.name, (newVal, oldVal) => {
        console.log('persion 值发生变化了', newVal, oldVal)
    })
    // 监视，情况四：监视响应式对象中的某个属性，且该属性是对象类型的，可以直接写，也能写函数，更推荐写函数
    watch(() => persion.car, (newVal, oldVal) => {
        console.log('persion.car 值发生变化了', newVal, oldVal)
    }, {deep: true})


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