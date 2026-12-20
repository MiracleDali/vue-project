// 创建一个路由器，并暴露出去

// 第一步：引入 路由组件
import { createRouter, createWebHistory, createWebHashHistory } from 'vue-router'
// 引入 组件
// 这些是路由组件 行业规范 需要放在 "pages 或 views" 文件夹下
import Home from '@/pages/Home.vue'
import News from '@/pages/News.vue'
import About from '@/pages/About.vue'


// 第二步：创建路由器
const router = createRouter({
    history: createWebHashHistory(),  // 路由器的工作模式
    // 路由规则
    routes: [
        {   // 设置默认路由
            path: '/',
            redirect: '/home',
        },
        {
            name: 'zhuye',        // 路由规则的名称
            path: '/home',        // 路由规则的匹配路径
            component: Home,      // 匹配成功后，显示的组件
        },
        {
            name: 'xinwen',
            path: '/news',
            component: News,
        },
        {
            name: 'guanyu',
            path: '/about',
            component: About,
        },
    ]
})

// 第三步：暴露路由器
export default router