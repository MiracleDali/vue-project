import { reactive, onMounted } from 'vue'
import axios from 'axios'


export default function () {
    // 数据
    let dogList = reactive<string[]>([])

    // 方法
    async function addDog() {
        try {
            let result = await axios.get('https://dog.ceo/api/breed/pembroke/images/random')
            dogList.push(result.data.message)
        } catch (error) {
            alert(error)
            return
        }
    }

    // 钩子
    onMounted(() => {
        addDog()
    })

    // 向外部提供数据和方法
    return { dogList, addDog }
}
