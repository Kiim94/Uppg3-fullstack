<script setup>
const props = defineProps(["name", "age"]);

const emit = defineEmits(["greet"]);

function sendGreeting() {
    emit("greet", props.name);
}
</script>

<template>
    <h4>Hej {{ props.name }}!</h4>
    <p>Så du är {{ props.age }} gammal.</p>
    <button @click="sendGreeting">Hej från barnet!</button>
</template>

<style>
</style>