4.4.【路由器 router 的两种工作模式】

前端框架路由器通用总结

[查看-history 和 hash模式的具体代码](./router/index.ts#L4-L14)

1. **`history`模式**

   > 优点：`URL`更加美观，不带有`#`，更接近传统的网站`URL`。
   >
   > 缺点：后期项目上线，需要服务端配合处理路径问题，否则刷新会有`404`错误。
   >
   > ```Vue
   > const router = createRouter({
   >   	history:createWebHistory(), //history模式
   >     // 路由规则
   >     routes: [
   >         {   // 设置默认路由
   >             path: '/',
   >             redirect: '/home',
   >         },
   >     ]
   > })
   > ```
   >
2. **`hash`模式**

   > 优点：兼容性更好，因为不需要服务器端处理路径。
   >
   > 缺点：`URL`带有`#`不太美观，且在`SEO`优化方面相对较差。
   >
   > ```Vue
   > const router = createRouter({
   >   	history:createWebHashHistory(), //hash模式
   >   	/******/
   > })
   > ```
   >
