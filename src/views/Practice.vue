<script setup>
//imports
import { ref, onMounted } from "vue";
import Greeting from "../components/practice/Greeting.vue";
import NameCard from "../components/practice/NameCard.vue";
import { getGames, createGame, deleteGame } from "../api/api.js";
import GameList from "../components/practice/GameList.vue";

onMounted(() => {
    loadGames();
})

const practiceGames = ref([]);
const errorMsg = ref("");

async function loadGames() {
    errorMsg.value = "";

    try {
        //för att visa spelen behöver vi deras värden: vi väntar in getGames() så vi kan se detta
        practiceGames.value = await getGames();

    } catch (err) {
        errorMsg.value = err.message;
    }
}

//skapa en räknare, börja med 0
const counter = ref(0);

//visa namn
const text = ref("");

//test av attribut
const isHappy = ref(true);

const showMessage = ref(false);

const meddelande = showMessage ? "Visa" : "Dölj";

//skriva ut med v-for
const books = ref([
    {
        id: 1,
        title: "1984",
        author: "George Orwell",
        year: 1949
    },
    {
        id: 2,
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        year: 1960
    },
    {
        id: 3,
        title: "The Catcher in the Rye",
        author: "J.D. Salinger",
        year: 1951
    }
]);

//formulär
const newBook = ref({
    title: "",
    author: "",
    year: ""
});

function addBook() {
    books.value.push({ ...newBook.value });

    newBook.value = {
        title: "",
        author: "",
        year: ""
    }
}

//övning Props/Emit
const greeting = ref("");

function handleGreeting(name) {
    greeting.value = "Barnet hälsar till " + name
}
const names = ref([{ id: 1, name: "Anna" }, { id: 2, name: "Erik" }, { id: 3, name: "Lisa" }, { id: 4, name: "Johan" }]);

//filtrera genom arrayen med namn, behåll bara de som INTE har samma id som ska bort
function removeName(id) {
    names.value = names.value.filter(person => person.id !== id);
}

const selectedGame = ref(null);
function selectGame(game) {
    selectedGame.value = game;
}
</script>
<template>
    <main>
        <h1>Vue-övningar</h1>
        <p>På denna sida tänkte jag öva på Vue.js. Det kan se ganska rörigt ut, men är tänkt att senare fungera som
            en slags lathund.</p>
        <div class="cards">
            <section>
                <h2>Räknare</h2>
                <p>Aktuellt värde: {{ counter }}</p>
                <button @click="counter++" class="btn-practice">Öka värdet</button>
                <button @click="counter--" v-bind:disabled="counter === 0" class="btn-practice">Minska värdet</button>
            </section>

            <section>
                <h2>Dynamisk text</h2>
                <p>Skriv något i input nedan och se det här: {{ text }}</p>
                <input v-model="text" placeholder="Skriv här...">
            </section>

            <section>
                <h2>Test attribut</h2>
                <p>Hur mår jag idag?</p>
                <p v-if="isHappy" v-bind:class="{ happy: isHappy }">Jag är glad!</p>
                <p v-else-if="!isHappy" v-bind:class="{ sad: !isHappy }">Jag är ledsen...</p>
                <button @click="isHappy = !isHappy" class="btn-practice">Ändra mood</button>

                <!--
                v-for används för att upprepa ett element. n in 2 betyder att jag vill skapa elementet två gånger. 
                n är variabelnamnet jag själv valt (kunde varit i, banan eller smiley) 
                :key ger varje element en unik identifierare
                
                I JS blir det ungefär: for(let i = 1; i <= 2; i++)
                -->
                <p>Här är ett hemligt meddelande <span v-for="n in 2" v-bind:key="n" style="font-size:2rem;">🤫</span>
                </p>
                <!--
                v-show: styr om elementet visas eller ej. Elementet finns kvar, men fungerar som om det toggler med display: none-->
                <p v-show="showMessage" class="secret">Så hemligt att det inte existerar! <span
                        style="font-size:2rem">🤯</span></p>
                <button @click="showMessage = !showMessage" class="btn-practice">{{ showMessage ? "Dölj" : "Visa"
                }}</button>
            </section>

            <section>
                <h2>Formulär</h2>
                <p>Övning med formulär</p>
                <form @submit.prevent="addBook">
                    <label for="title">Titel:</label>
                    <input v-model="newBook.title" type="text" name="title" id="title">

                    <label for="author">Författare:</label>
                    <input v-model="newBook.author" type="text" name="author" id="author">

                    <label for="year">År:</label>
                    <input v-model="newBook.year" type="text" name="year" id="year">

                    <button type="submit" class="btn-practice">Lägg till</button>
                </form>
            </section>

            <section>
                <h2>Lista med v-for</h2>
                <!-- Upprepa element, och fyll i med info från dynamisk array (books). :key gör att Vue kan hålla reda på de olika elementen och uppdatera-->
                <div class="bookCard" v-for="book in books" v-bind:key="book.id">
                    <!-- Sedan book.title för att bestämma vilken ordning delar från objekt ska visas-->
                    <h3>{{ book.title }}</h3>
                    <p>Författare: {{ book.author }}</p>
                    <p>År: {{ book.year }}</p>

                </div>
            </section>



            <section>
                <h2>Props och Emit</h2>
                <p>Barnet behöver en defineProps(), föräldern en import av komponenten:</p>
                <p>Med defineEmits() ger man barnet möjlighet att kommunicera med föräldern. En defineEmits() hos
                    barnet,
                    bestämmer vad som ska skickas,
                    en funktion hos föräldern som tar emot det som skickas. Går därefter att använda (se meddelandet
                    efter
                    knappen "Hej från barnet" har
                    klickats på).
                </p>
                <!-- v-bind: används för att binda ett värde till HTML attribut eller komponent-props. -->
                <Greeting v-bind:name="'Besökare'" v-bind:age="24" @greet="handleGreeting"></Greeting>
                <p>{{ greeting }}</p>

                <p>Övningen nedan gjordes med props och emit, för att både ta emot/visa information och ta bort ett namn
                    tillfälligt.</p>
                <ul>
                    <li v-for="person in names" v-bind:key="person.id">
                        <NameCard v-bind:name="person.name" v-bind:id="person.id" @delete="removeName"></NameCard>
                    </li>
                </ul>
            </section>

            <section>
                <h3>Övning mer props och emit med api</h3>
                <p>Klicka på ett spel i listan.</p>
                <GameList v-bind:games="practiceGames" @selectGame="selectGame"></GameList>
                <hr>
                <div v-if="selectedGame">
                    <h3>Valt spel:{{ selectedGame.title }}</h3>
                    <p>Genre: {{ selectedGame.genre }}</p>
                    <p>Släpptes: {{ selectedGame.releaseYear }}</p>
                </div>
            </section>
        </div>
    </main>
</template>

<style scoped>
.happy {
    color: green;
    font-weight: bold;
}

.sad {
    color: darkblue;
    font-weight: bold;
}

.cards {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    margin: 1rem auto;
    gap: 1rem;
}

.btn-practice {
    margin-right: 0.5rem;
}

section {
    border: 1px solid darkslategray;
    border-radius: 8px;
    padding: 1.2rem;
}

.secret {
    background-color: firebrick;
    color: white;
    max-width: 400px;
    padding: 1rem;
}

input {
    max-width: 400px;
}

.bookCard {
    background-color: darkslategray;
    width: 100%;
    max-width: 500px;
    margin: 0.4rem auto;
    padding: 1rem;
    color: antiquewhite;
}

.bookCard h3 {
    text-decoration: underline;
}

form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}


@media (max-width:750px) {
    .cards {
        grid-template-columns: 1fr;
        margin: 0 1rem;
    }
}

@media (max-width:450px) {}
</style>