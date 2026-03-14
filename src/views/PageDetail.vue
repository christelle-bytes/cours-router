<script setup>

import { ref, onMounted } from 'vue'
import{useRoute} from 'vue-router'
const route=useRoute()
 const id= route.params.postId
 const postList=JSON.parse(localStorage.getItem("listPost"))
 let resultat= ref("")
 function filte(){
   resultat.value= postList.find(ele=>ele.id===Number(id))
   console.log(resultat.value);
   

}
 onMounted(()=>{
    filte()
 })
</script>


<template>
<div>
    <RouterLink to="/blog"> retour </RouterLink>
    <h1>Detail du contenu</h1>
    <h2>{{resultat.title}}</h2>
    <p>{{ resultat.id }}--{{ resultat.body }}</p>
</div>

</template>


<style scoped>


</style>