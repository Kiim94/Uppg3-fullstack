<script setup>

//varför är denna både lätt och svår att förstå?
//formen behöver veta vad som ska skickas. 
//föräldrakomponent (i detta fall Interest.vue) skickar info till barnkomponent (Form.vue)
const props = defineProps(["newGame"]);

//men om barnkomponent ska kommunicera med föräldern, så behövs emit
//@ kan ses ungefär som en eventlistener: @click, @increase-by osv
//men först måste vi göra så att vi vet att ngt ska skickas
const emit = defineEmits(["submit"]);

//skicka händelse - submit - och objektet - newGame
function submitGame() {
    emit("submit", props.newGame); //obs till mig: tänk på att vi har gjort newGame tillgängligt här - genom props-namnet framför!
}
</script>
<template>

    <!--@submit.prevent gör att sidan inte laddas om eller navigerar bort när man lägger till nytt spel
        ="submitGame" kallar på funktionen, ska lägga till spelet-->
    <form @submit.prevent="submitGame">
        <label for="title">Titel</label>
        <!--v-model: koppla input till objekt som ska sparas i api/till tabellen. v-model gör att objektet uppdateras automatiskt-->
        <!--props.newGame.title: pga att newGame är i Interest så måste vi referera till den. det görs via props-->
        <input type="text" id="title" placeholder="Skriv spelets titel..." required v-model="props.newGame.title">

        <label for="genre">Genre</label>
        <input type="text" id="genre" placeholder="Skriv spelets genre..." required v-model="props.newGame.genre">

        <label for="releaseYear">Utgivningsår</label>
        <input type="number" id="releaseYear" placeholder="T.ex 2015" min="1960" max="2040" required
            v-model.number="props.newGame.releaseYear">

        <p><b>Välj status:</b></p>
        <div>
            <label for="done">Avklarad</label>
            <!--:value="true" : pga att det är två av samma (true/false), så måste värdet sättas för hur de skiljer sig åt-->
            <input type="radio" id="done" name="status" v-model="props.newGame.completed" :value="true">

            <label for="notDone">Inte avklarad</label>
            <input type="radio" id="notDone" name="status" v-model="props.newGame.completed" :value="false">
        </div>
        <button type="submit" class="btn-form">Spara spel</button>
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

.btn-form {
    margin: 0 auto;
}
</style>