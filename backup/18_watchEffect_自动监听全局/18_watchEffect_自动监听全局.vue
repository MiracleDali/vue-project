<template>
    <div class="person">
        <h2>需求：当水温达到60度，或水位达到8米时。发送告警信息</h2>
        <h2>当前水温:{{ temp }}℃</h2>
        <h2>当前水位:{{ height }}m</h2>
        <button @click="changeTemp">点我水温加十</button>
        <button @click="changeHeight">点我水位加一</button>
    </div>
</template>


<script setup lang="ts" name="Person123">
    import { ref,watch,watchEffect } from 'vue'

    // 数据
    let temp = ref(0)
    let height = ref(0)

    // 方法
    function changeTemp() {
        temp.value += 10
    }
    function changeHeight() {
        height.value++
    }

    // 监听
    // watch([temp,height],(newVal)=>{
    //     // 从 newVal 中获取到最新的值
    //     let [newTemp,newHeight] = newVal
    //     if(newTemp >= 60 || newHeight >= 8) {
    //         alert('告警信息：水温或水位超过阈值')
    //     } 
    //     console.log('当前水温:',newTemp,'当前水位:',newHeight)  
    // })

    // 使用watchEffect 监视
    watchEffect(() => {
        if(temp.value >= 60 || height.value >= 8) {
            // alert('告警信息：水温或水位超过阈值')
            console.log('告警信息：水温或水位超过阈值')
        }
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