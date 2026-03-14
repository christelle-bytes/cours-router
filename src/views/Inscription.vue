<script setup>
import { onMounted, ref } from "vue";


const router = useRouter
const utilisateur = ref([])
const enterNom = ref('')
const enterEmail = ref('')
const enterPass1 = ref('')
const enterPass2 = ref('')
function ajouter() {
    if (enterNom.value.length > 3 && enterPass1.value === enterPass2.value) {
        const information = {
            id: Date.now(),
            nom: enterNom.value,
            email: enterEmail.value,
            pass1: enterPass1.value,
            pass2: enterPass2.value
        }
        utilisateur.value.push(information)
        localStorage.setItem("infoUtilisateur", JSON.stringify(utilisateur.value))

        enterNom.value = ''
        enterEmail.value = ''
        enterPass1.value = ''
        enterPass2.value = ''
        window.location = "http://localhost:5173/";
        return;
    }
        alert("Informations incorrectes")
       
}


</script>


<template>

    <h1>La page d'inscription</h1>

    <form action="">
        <h3>Formulaire d'inscription</h3>
        <label for="">Nom d'utilisateur</label>
        <input v-model="enterNom" type="text" placeholder="nom!" required>
        <label for="">entrer votre email </label>
        <input v-model="enterEmail" type="email" placeholder="email" required>
        <label for="">enter votre mot de passe</label>
        <input v-model="enterPass1" type="password" placeholder="mot de passe" required>
        <label for="">Comfirmez votre mot de passe</label>
        <input v-model="enterPass2" type="password" placeholder="Comfirmation" required>
        <button @click.prevent="ajouter">S'inscrire</button>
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
</style>