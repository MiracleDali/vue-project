<template>
    <div class="app">
        <h2 class="title">Vue 路由测试</h2>

        <!-- 导航区 -->
        <div class="navigate">
            <RouterLink to="/home" active-class="active">首页</RouterLink>
            <RouterLink to="/news" active-class="active">新闻</RouterLink>
            <RouterLink to="/about" active-class="active">关于</RouterLink>
            <!-- test -->
        </div>

        <!-- 展示区 -->
        <div class="main-content"> 
            <RouterView></RouterView>
        </div>

    </div>
</template>


<script lang="ts" setup name="App">
    // 导入组件 作用是告诉编译器，这个文件是一个组件
    import {RouterView, RouterLink} from 'vue-router'
</script>


<style scoped>

.app {
    max-width: 1500px;
    margin: 40px auto;
    padding: 30px;
    background: #d5d5d589;
    border-radius: 12px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.title {
    text-align: center;
    color: #409eff;
    margin-bottom: 24px;
    font-size: 24px;
}

.navigate {
    display: flex;
    justify-content: center;
    gap: 24px;
    padding: 16px 0;
    border-bottom: 1px solid #ebeef5;
    margin-bottom: 24px;
}

.navigate a {
    text-decoration: none;
    color: #606266;
    font-size: 16px;
    padding: 6px 16px;
    border-radius: 6px;
    transition: all 0.2s;
}

.navigate a:hover {
    background: #ecf5ff;
    color: #409eff;
}

.navigate a.active {
    color: #409eff;
    font-weight: bold;
}

.main-content {
    min-height: 200px;
    padding: 24px;
    text-align: center;
    background: #fafafa;
    border-radius: 8px;
    color: #909399;
}
</style> 