<script setup>
import {ref} from "vue";

const games =ref([
    {
    _id: '1',
    title: 'The Witcher 3',
    genre: 'RPG',
    releaseYear: 2015,
    completed: false
  },
  {
    _id: '2',
    title: 'Elden Ring',
    genre: 'Action RPG',
    releaseYear: 2022,
    completed: true
  }
])
</script>

<template>
    <div>
        <h1>Mitt intresse</h1>
        <p>Här nedan är en tabell som visar ett av mina favoritintressen: spel.</p>
        <p>Den använder mitt api som jag skapade för uppgift 2.</p>
    </div>
</template>