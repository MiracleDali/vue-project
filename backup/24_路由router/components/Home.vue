<template>
    <div class="home">
        <h3>首页</h3>
        <p>欢迎来到 Vue 路由测试项目！</p>
        <div class="card">
            <p>当前时间: {{ time }}</p>
            <p>计数器: {{ num }}</p>
            <button @click="num++">+1</button>
            <button @click="num--">-1</button>
        </div>
    </div>
</template>

<script lang="ts" setup name="Home">
import { ref, onMounted, onUnmounted } from 'vue'

const time = ref('')
const num = ref(0)
let timer: number | null = null

const updateTime = () => {
    const now = new Date()
    time.value = now.toLocaleTimeString()
}

onMounted(() => {
    updateTime()
    timer = window.setInterval(updateTime, 1000)
})

onUnmounted(() => {
    if (timer !== null) {
        clearInterval(timer)
    }
})
</script>

<style scoped>
.home {
    padding: 20px;
}

.home h3 {
    color: #409eff;
    margin-bottom: 12px;
}

.home p {
    color: #606266;
    margin-bottom: 12px;
}

.card {
    padding: 16px;
    background: #f5f7fa;
    border-radius: 8px;
    display: inline-block;
}

.card button {
    padding: 6px 14px;
    margin: 0 6px;
    font-size: 14px;
    color: #fff;
    background: #409eff;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    transition: background 0.2s;
}

.card button:hover {
    background: #66b1ff;
}
</style>