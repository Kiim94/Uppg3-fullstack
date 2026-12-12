<script setup>
const props = defineProps(["name", "id"]);

const emit = defineEmits(["delete"]);

function deleteName() {
    emit("delete", props.id);
}

</script>
<template>
    <div>
        <h3>{{ props.name }}</h3>
        <button @click="deleteName">Ta bort</button>
    </div>
</template>