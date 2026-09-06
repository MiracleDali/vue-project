<template>
    <div class="person">
        <h2>当前求和为: {{ sum }} 放大10倍为: {{ bigSum }}</h2>
        <button @click="add">点我sum+1</button>
        <hr>
        <img v-for="(dog,index) in dogList" :key="index" :src="dog" alt="">
        <br>
        <button @click="addDog">点我在来一个狗</button>
    </div>
</template>


<script lang="ts" setup name="Person123">
    import useSum from '@/hooks/useSum'
    import useDog from '@/hooks/useDog'

    const {sum, add, bigSum} = useSum()
    const {dogList, addDog} = useDog()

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
    img {
        height: 100px;
        margin-right: 10px;
    }
</style>