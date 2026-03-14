<script setup>
import { ref, computed } from 'vue'
const props = defineProps({
    conte: Object
})
const texteComplet = ref(false)
const courtText = computed(() => {
    return props.conte.body.split(' ').slice(0, 10).join(' ') + '...'
})

</script>


<template>
    <article class="contenu">
        <div>

            <p>
                {{ texteComplet ? conte.body : courtText }}
            </p>
           <div class="button">
               <button> 👀{{ conte.views }}</button> 
               <button> 👍{{ conte.reactions.likes }}</button>
           </div>

            <router-link :to="{name:'myBlog',params:{postId:conte.id}}">
                      <span>voir plus</span>
             </router-link>
             <!-- `/post/${conte.id}` -->
        </div>
    </article>



</template>


<style scoped>
.contenu {
    text-align: center;
    border: 1px solid;
    width: 300px;
   min-height: 100px;
   background-color:rgb(23, 118, 196);
   color: #fff;
   font-size: 1.2rem;
   border-radius: 10px;
}
button {
background-color:aliceblue;
color: black;
border: none;
margin-right: 1rem;
margin-bottom: 1rem;
border-radius: 5px;
} 

a {
   text-decoration: none;
   color: black;
   background-color: white;
   font-size: 1rem;
   padding-inline: 1rem;
   border-radius: 5px;
   transform: all 1px;
}
a:hover{
    /* text-shadow: 5px 5px 2px ; */
    color: rgb(23, 118, 196);
}

</style>