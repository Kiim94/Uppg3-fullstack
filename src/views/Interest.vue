<script setup>

//ref: värdet inuti variabel reagerar och uppdaterar värdet automatiskt när det förändras
//onMounted: ungefär JS DOMContentLoaded
import { ref, computed, onMounted } from "vue";
import { getGames, createGame, deleteGame } from "../api/api";
import Table from "../components/Table.vue";
import Form from "../components/Form.vue";

//använd ref() för att det ska vara ett reaktivt värde
//js array: const games = []. Inte direkt reaktivt. Med vue: const games = ref([]).
const games = ref([]);
const loading = ref(true);
const error = ref("");

//ladda in spelen
async function loadGames() {

    //töm föregående felmeddelande, om sådant finns
    error.value = "";

    //gör loading till true när spel ska laddas in. Annars blir den false för alltid efter loadGames() är klar
    loading.value = true;

    try {
        //för att visa spelen behöver vi deras värden: vi väntar in getGames() så vi kan se detta
        games.value = await getGames();

    } catch (err) {
        error.value = err.message;

    } finally {
        //laddningen är över! gör loading till false så laddningsmeddelandet försvinner
        //finally körs oavsett om laddningen gick eller inte
        loading.value = false;
    }
}

//döpt om newGame till gameData: för nu innehåller den data från Form
async function addGame(gameData) {
    error.value = "";
    try {

        //await på att skapa spelet med den data vi fått från Form
        await createGame(gameData);


        //töm formuläret så gamla värden inte hänger kvar
        newGame.value = {
            title: "",
            genre: "",
            releaseYear: "",
            completed: false
        }

        //ladda om så vi ser nya tabellen
        await loadGames();

        //fånga upp eventuella fel
    } catch (err) {
        error.value = err.message;
    }

}

//för att radera spel behöver vi id
async function removeGame(id) {
    error.value = "";
    try {
        //await på deleteGame(id)
        //och så ladda om så vi ser resultat i tabellen
        await deleteGame(id);
        await loadGames();
    } catch (err) {
        error.value = err.message;
    }
}

//fungerar ungefär som DOMContentLoaded: körs när sidan öppnas. Det första vi vill är att api/tabellen laddas in
//onMounted är en Lifecycle Hook. Den väntar tills komponentens HTML-elemnt finns på sidan INNAN funktionen körs
onMounted(() => {
    loadGames();
})

//denna skickas till Form.vue. Den innehåller sådant som ska fyllas i
const newGame = ref({
    title: "",
    genre: "",
    releaseYear: "",
    completed: false //false, för om det inte fylls i så får det automatiskt värde
})

//för kul: visa hur många spel som har completed = true
const completedGames = computed(() => {
    return games.value.filter(game => game.completed).length
})

</script>

<template>
    <main>
        <section>
            <div>
                <h1>Mitt intresse</h1>
                <p>Här nedan är en tabell som visar ett av mina favoritintressen: spel.</p>
                <p>Den använder mitt api som jag skapade för uppgift 2.</p>
            </div>
        </section>
        <section>
            <!--om api laddas, visa meddelande. -->
            <p v-if="loading" class="loading-msg">Hämtar spel... ⏳</p>


            <!--skicka objektet newGame till Form. Om @submit triggas, kalla på funktionen addGame-->
            <Form v-bind:newGame="newGame" @submit="addGame"></Form>

            <!--Om något går fel, visa det meddelandet-->
            <p v-if="error" class="error-msg">⚠️{{ error }}</p>

        </section>
        <section>
            <p>Antal avklarade spel: {{ completedGames }}</p>
            <!--skicka objektet/listan games till Table. Om @delete triggas, kalla på funktionen removeGame-->
            <Table v-bind:games="games" @delete="removeGame"></Table>
        </section>


    </main>
</template>

<style scoped>
.loading-msg {
    color: #ff5f15;
}

.error-msg {
    color: crimson;
}

.error-msg,
.loading-msg {
    font-weight: bold;
    font-size: large;
    text-align: center;
}
</style>