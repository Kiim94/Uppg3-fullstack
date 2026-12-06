<script setup>

//ref: värdet inuti variabel reagerar och uppdaterar värdet automatiskt när det förändras
//onMounted: ungefär JS DOMContentLoaded
import { ref, onMounted } from "vue";
import { getGames, createGame, deleteGame } from "../api/api";
import Table from "../components/Table.vue";
import Form from "../components/Form.vue";

const games = ref([]);
const loading = ref(true);
const error = ref("");

async function loadGames() {
    try {
        games.value = await getGames();
    } catch (err) {
        error.value = err.message;
    } finally {
        loading.value = false;
    }
}

async function addGame() {
    try {
        await createGame(newGame.value);
        await loadGames();

        newGame.value = {
            title: "",
            genre: "",
            releaseYear: "",
            completed: false
        }
    } catch (err) {
        error.value = err.message;
    }
}

async function removeGame(id) {
    try {
        await deleteGame(id);
        await loadGames();
    } catch (err) {
        error.value = err.message;
    }
}

onMounted(() => {
    loadGames();
})

const newGame = ref({
    title: "",
    genre: "",
    releaseYear: "",
    completed: false //false, för om det inte fylls i så får det automatiskt värde
})
</script>

<template>
    <main>

        • En undersida som konsumerar din externa webbtjänst och skriver ut på lämpligt sätt. Förslagsvis till en
        tabell. Här ska det också gå att radera data och finnas formulär för att lägga till data.
        <section>
            <div>
                <h1>Mitt intresse</h1>
                <p>Här nedan är en tabell som visar ett av mina favoritintressen: spel.</p>
                <p>Den använder mitt api som jag skapade för uppgift 2.</p>
            </div>
        </section>
        <section>
            <!--om api laddas, visa meddelande. Annars, om något går fel, visa det meddelandet-->
            <p v-if="loading" class="loading-msg">Hämtar spel... ⏳</p>
            <p v-else-if="error" class="error-msg">⚠️{{ error }}</p>

            <Form :newGame="newGame"></Form>


        </section>
        <section>
            <Table :games="games"></Table>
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