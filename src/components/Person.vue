<template>
    <div class="person">
        <h1>china</h1>
        <h2 ref="title2">北京</h2>
        <h3>昌平</h3>
        <button @click="showLog">点我输出H2这个元素</button>
    </div>
</template>


<!-- 
用在普通 DOM 标签上，获取的是 DOM 节点
用在 组件 标签上，获取的是组件实例对象
-->

<script setup lang="ts" name="Person123">
    import { ref } from 'vue'

    // 数据
    let title2 = ref()
 
    // 方法
    // 这里获取的是 DOM 节点
    function showLog() {
        console.log(title2.value)
    }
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