<template>
    <div class="about">
        <h3>关于页面</h3>
        <p>这是一个测试页面 🎉</p>
        <button @click="count++">点击次数: {{ count }}</button>
    </div>
</template>

<script lang="ts" setup name="About">
    import { ref } from 'vue'

    const count = ref(0)

    // 生命周期钩子
    import { onMounted, onUnmounted } from 'vue'
        // onMounted 是在页面加载完成后执行
    onMounted(() => {
        console.log('About 页面挂载完成')
    })
        // onUnmounted 是在页面卸载时执行
    onUnmounted(() => {
        console.log('About 页面卸载完成')
    })
</script>

<style scoped>
.about {
    padding: 20px;
}

.about h3 {
    color: #409eff;
    margin-bottom: 12px;
}

.about p {
    color: #606266;
    margin-bottom: 16px;
}

.about button {
    padding: 8px 18px;
    font-size: 14px;
    color: #fff;
    background: #409eff;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    transition: background 0.2s;
}

.about button:hover {
    background: #66b1ff;
}
</style>