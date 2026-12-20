<template>
    <div class="app">
        <!-- 这样的写法是 “一般组件” 约定俗成放在 "components" 文件夹下 -->
        <Header/>

        <!-- 导航区 -->
        <div class="navigate">
            <!-- 下面这些是 “路由组件” 行业规范，放在 "views 或 pages" 文件夹下 -->
            <RouterLink to="/home" active-class="active">首页</RouterLink>      <!-- 第一种：to的字符串写法 -->
            
            <RouterLink :to="{name: 'xinwen'}" active-class="active">新闻</RouterLink>    <!-- 第二种：to的对象写法  使用name属性跳转 -->
            
            <RouterLink :to="{path:'/about'}" active-class="active">关于</RouterLink>     <!-- 第二种：to的对象写法  使用path属性跳转  -->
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
    import Header from './components/Header.vue'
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