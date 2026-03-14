<script setup>
const utilisateurInfo=JSON.parse(localStorage.getItem("infoUtilisateur"))

</script>

<template>

    <h1>La page de connexion</h1>
    <form action="">
         <h3>formulaire de connexion</h3>
        <label for="">Votre email</label>
        <input type="email" placeholder="email...">
        <label for="">Entez votre mot de passe</label>
        <input type="password" placeholder="mot de passe!!!">

        <router-link to="/blog">se connecter</router-link>
        
        <router-link :to="{name:'inscri'}"> Inscription </router-link>
    </form>
</template>


<style scoped>
form {
    border: 1px solid;
    display: flex;
    flex-direction: column;
    width: 600px;
    text-align: center;
}

input {
    width: 200px;
    margin-left: 200px;
    margin-bottom: 30px;
    padding: 10px;
}

button {
    width: 100px;
    margin-left: 250px;
    margin-bottom: 30px;
}
a {
    text-decoration: none;
}
</style>