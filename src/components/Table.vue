<script setup>

const props = defineProps(["games"]);
</script>
<template>
    <table>
        <thead>
            <tr>
                <th>Titel</th>
                <th>Genre</th>
                <th>Utgivningsår</th>
                <th>Status</th>
                <th>Hantera</th>
            </tr>
        </thead>
        <!--:key = attribut som används med v-for. fungerar som unik identifierare, här med game._id
        Tänkt typ primary key i MySQL-->
        <tbody>
            <tr v-for="game in props.games" :key="game._id">
                <td>{{ game.title }}</td>
                <td>{{ game.genre }}</td>
                <td>{{ game.releaseYear }}</td>
                <td>{{ game.completed ? "Done" : "Not done" }}</td>
                <td><button @click="removeGame(game._id)">Radera</button></td>
            </tr>
        </tbody>
    </table>
</template>
<style scoped>
table {
    border-collapse: collapse;
    width: 100%;
    max-width: 1200px;
    border: 2px solid darkslateblue;
}

table th,
table td {
    padding: 1.4rem;
    border-bottom: 1px solid darkslateblue;
    text-align: center;
}

table td {
    border-right: 1px solid darkslateblue;
}

tr:nth-child(even) {
    background-color: rgb(164, 158, 204);
}

table button {
    border: none;
    margin: 0 auto;
    display: block;
    width: 100%;
    padding: 1rem;
    cursor: pointer;
    background-color: tomato;
    color: white;
    font-weight: bold;
    font-size: 1rem;
    transition: 0.3s ease;
}

table button:hover {
    background-color: red;
}
</style>