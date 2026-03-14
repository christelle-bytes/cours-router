<script setup>
import BodyComp from "@/components/BodyComp.vue";
import { onMounted, ref } from "vue";
const contenu = ref([])
const loading = ref(true)

onMounted(async () => {
    try {
        const response = await fetch('https://dummyjson.com/posts')
        const data = await response.json()
        contenu.value = data.posts
        console.log(contenu.value);
        localStorage.setItem("listPost", JSON.stringify(contenu.value))

    } catch (error) {
        console.error('erreur de connexion', error)
    } finally {
        loading.value = false
    }
})

</script>


<template>

    <h1>Blog</h1>
    <aside>
        <router-link :to="`/blog/infobenin`">info benin</router-link> <br>
        <router-link :to="{name:'nationale'}">Info nationale</router-link> <br>
        <router-link :to="{ name:'inf'}">Info</router-link>
    </aside>

    <RouterView />

    <p v-if="loading">Montage du cotenu...</p>
    <div v-else class="article">
        <BodyComp v-for="conte in contenu" :key="conte.id" :conte="conte" />
    </div>
</template>


<style scoped>
h1 {
    text-align: center;
    color: rgb(43, 43, 221)
}

.article {
    display: flex;
    flex-wrap: wrap;
    gap: 2rem;
}
</style>