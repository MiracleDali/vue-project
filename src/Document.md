4.5.  路由 router【to的两种写法】

```Vue
<!-- 第一种：to的字符串写法 -->
<router-link active-class="active" to="/home">主页</router-link>

<!-- 第二种：to的对象写法 -->
<router-link active-class="active" :to="{path:'/home'}">Home</router-link>
```

[点击查看具体使用方法](./App.vue#L11-L13)
