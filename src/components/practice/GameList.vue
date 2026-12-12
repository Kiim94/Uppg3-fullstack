<script setup>
const props = defineProps(["games"]);

const emit = defineEmits(["selectGame"]);

function selectGame(game) {
    emit("selectGame", game);
}
</script>
<template>
    <div v-for="game in props.games" v-bind:key="game._id" @click="selectGame(game)">
        <h4>{{ game.title }}</h4>
        <p>{{ game.genre }}</p>
    </div>
</template>