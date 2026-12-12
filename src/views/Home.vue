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
        <section>
            <h1>Spel: mitt fritidsintresse</h1>
            <p>Att spela spel för att stänga av hjärnan och koppla av är något av det bästa jag vet. Det kan förvisso
                också vara ett tveeggat svärd: jag sätter mig vid datorn/konsolen/mobilen, höjer huvudet och ser
                gryningsljuset
                skina in genom fönstret. Oops!
            </p>
            <p>På undersidan INTRESSE kan du se några av de spel jag har spelat, om jag har klarat av dem eller inte
                samt
                lägga till nya om du vill.
            </p>
            <p>Sidan Tankar innehåller mina tankar kring vad jag tyckte gick bra, dåligt, installation med mera. Kan
                vara kaotisk – beträdes på egen risk.
            </p>
            <p>Slutligen har jag en sida som inte var med i uppgiftskravet, men som jag gärna ville behålla för
                framtiden:
                en övningssida som heter Övning. Där har jag testat olika Vue.js funktioner och koncept som reaktiv
                data, kommunikation mellan
                komponenter (props och emit) med mera.
            </p>
            <p>Den sidan är främst till för egen inlärning och upplevdes som värdefull som eventuell lathund i
                framtiden.</p>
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
    top: 38%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: white;
}
</style>