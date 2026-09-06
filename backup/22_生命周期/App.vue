<template>
    <!-- html -->
    <Person v-if="isShow"/>
</template>


<script lang="ts" setup name="App">
    // JS 或 TS
    import Person from './components/Person.vue'
    import { ref, onMounted } from 'vue'

    let isShow = ref(true)

        // 挂载完毕
    onMounted(() => {
        console.log('父--挂载完毕')
    })
</script>


<style>
    /* 样式 */
</style>