<script setup>
</script>
<template>
    <div class="hero-img">
        <div class="hero-text">
            <h1>HEM</h1>
            <p>VÄLKOMMEN TILL MITT FÖRSTA VUE-PROJEKT</p>
        </div>
    </div>
    <main>
        <p>En startsida med huvudmeny, en banner (stor bild) samt kort information om ditt fritidsintresse.</p>
        <section>
            <h1>Spel: mitt fritidsintresse</h1>
        </section>

    </main>
</template>

<style scoped>
.hero-img {
    background-image: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)),
        url("/20240722_121739.jpg");

    height: 50vh;
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    position: relative;
}

.hero-text {
    text-align: center;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: white;
}
</style>