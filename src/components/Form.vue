<script setup>

//varför är denna både lätt och svår att förstå?
//formen behöver veta vad som ska skickas. Skapa en definition/referens till modellen för spel, alltså title, genre osv (finns i Interest.vue)
const props = defineProps(["newGame"]);
</script>
<template>
    <form @submit.prevent="addGame">
        <label for="title">Titel</label>
        <!--v-model: koppla input till objekt som ska sparas i api/till tabellen. v-model gör att objektet uppdateras automatiskt-->
        <input type="text" id="title" placeholder="Skriv spelets titel..." required v-model="props.newGame.title">

        <label for="genre">Genre</label>
        <input type="text" id="genre" placeholder="Skriv spelets genre..." required v-model="props.newGame.genre">

        <label for="releaseYear">Utgivningsår</label>
        <input type="number" id="releaseYear" placeholder="T.ex 2015" min="1960" max="2040" required
            v-model.number="props.newGame.releaseYear">

        <p>Välj status:</p>
        <div>
            <label for="done">Avklarad</label>
            <!--:value="true" : pga att det är två av samma (true/false), så måste värdet sättas för hur de skiljer sig åt-->
            <input type="radio" id="done" name="status" value="true" v-model="props.newGame.completed" :value="true">

            <label for="notDone">Inte avklarad</label>
            <input type="radio" id="notDone" name="status" value="false" v-model="props.newGame.completed"
                :value="false">
        </div>
        <button type="submit">Spara spel</button>
    </form>
</template>

<style scoped>
form {
    border-radius: 10px;
    background-color: #f4f4f4;
    padding: 2rem;
    border: 2px solid darkslateblue;
    margin-bottom: 1rem;
    display: flex;
    flex-direction: column;
    gap: 1.3rem;
}

form label {
    font-weight: bold;
    margin: 0;
    padding: 0;
}

form input {
    font-size: 1.1rem;
    padding: 0.5rem;

}

form button {
    font-size: 1.1rem;
    font-weight: 500;
    border: none;
    max-width: fit-content;
    margin: 0 auto;
    box-shadow: 4px 5px 10px rgba(0, 0, 0, 0.4);
    padding: 0.5rem 1rem;
    background-color: slateblue;
    color: #ffd3ac;
    transition: 0.3s ease;
}

form button:hover {
    color: #e7cdb7;
    background-color: rgb(60, 52, 114);
    cursor: pointer;
}
</style>