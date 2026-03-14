<script setup>


</script>


<template>
    <nav>
        <router-link to="/Home">Accueil</router-link>
        <router-link to="/a-propos">A propos</router-link>
        <router-link to="/services">Services</router-link>
        <router-link to="/blog" >Blog</router-link>
        <router-link to="/contact">Contact</router-link>
        <router-link :to="{name:'inscri'}"> Inscription </router-link>
        <router-link to="/"> Connection</router-link>
   
    </nav>

</template>


<style scoped>
nav {
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    background-color: aliceblue;
    padding: 2rem;
    margin-top: 1rem;
}

nav a {
    text-decoration: none;
    font-size:20px;
    font-weight: bold;
    color: rgba(0, 0, 255, 0.788);
}

nav a:hover {
    color: #002765;
    text-shadow: 5px 5px 3px;

}




</style>