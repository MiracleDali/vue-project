<template>
    <div class="news">
        <h3>新闻列表</h3>
        <ul>
            <li v-for="(item, index) in list" :key="index">{{ item }}</li>
        </ul>
        <button @click="add">添加一条</button>
    </div>
</template>

<script lang="ts" setup name="News">
import { ref } from 'vue'

const list = ref<string[]>([
    'Vue 3 正式版发布',
    'TypeScript 5.0 新特性',
    'Vite 构建速度再升级'
])

const add = () => {
    list.value.push('新闻 ' + (list.value.length + 1))
}
</script>

<style scoped>
.news {
    padding: 20px;
}

.news h3 {
    color: #409eff;
    margin-bottom: 12px;
}

.news ul {
    list-style: none;
    padding: 0;
    margin-bottom: 16px;
}

.news li {
    padding: 8px 12px;
    margin-bottom: 6px;
    background: #f5f7fa;
    border-radius: 4px;
    color: #606266;
}

.news button {
    padding: 8px 18px;
    font-size: 14px;
    color: #fff;
    background: #409eff;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    transition: background 0.2s;
}

.news button:hover {
    background: #66b1ff;
}
</style>