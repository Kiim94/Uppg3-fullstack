<script setup>

</script>

<template>
    <main>
        <section>
            <h1>Tankar kring Vue</h1>
            <p>Initialt var första tanken, as per usual, "Holy crap, how...?".</p>
            <p>Andra tanken var att Vue.js påminde ganska mycket om hur det är att jobba med TypeScript och Angular,
                följt av ytterligare svettningar då TypeScript, medan det var roligt att arbeta med, var lite läskigt
                när det gjordes med Angular (många mappar och filer lades till automatiskt, kunde
                vara överväldigande att komma igång).</p>

            <p>För att göra det lite lättare så delar jag upp hur det gick i kategorier här nedan. Denna sida kommer att
                fyllas
                i under arbetets gång med denna uppgift, så det kan verka något osammanhängande.</p>
            <p>Ursäkta om det upplevs så <b>¯\_( ͡° ͜ʖ ͡°)_/¯</b></p>
            <p class="notice">Jag har lagt till en sida utöver kravet: den är mest för egen användning och är tänkt för
                olika övningar, och senare som lathund.</p>
        </section>

        <section>
            <h2>Vad gick bra</h2>
            <ul>
                <li>Att skapa komponenter var inte särskilt svårt. Då tänker jag främst på navigeringen och footer samt
                    olika
                    undersidor som skapades. Så länge man kommer ihåg att importera dessa på rätt ställe, i rätt
                    ordning, så
                    var det inga större problem (enda som erbjöd motstånd var att komma ihåg vad App.Vue gör efter att
                    man inte använt den på ett tag).</li>
                <li>Testade computed() bara för att. Inget större problem att använda i nuläget att skriva ut antal
                    avklarade spel.</li>
                <li>Att koppla olika sidor och göra dem navigeringsbara! Gick relativt smidigt med hjälp av tutorials.
                    Grundläggande upplägg just nu.</li>
            </ul>
            <p></p>
        </section>
        <section>
            <h2>Vad gick dåligt</h2>
            <ul>
                <li><b>Props</b>. Förstod den inte alls så fick nöta och nöta. I nuläget
                    känner jag
                    att jag förstår... och inte förstår den. Komplicerade känslor. Får nog öva mer på just kommunikation
                    mellan komponenter.</li>
                <li><b>Komponenter</b>... navigation och footer gick som sagt bra. Men när det var Form och Table? Yeah.
                </li>
                <li><b>Emits</b>... Jag förstod att det är kommunikation från barn till föräldra-komponent, men att
                    faktiskt
                    använda det...</li>
            </ul>

            <h3> Extra svårt (╯°□°）╯︵ ┻━┻</h3>
            <ul>
                <li>
                    <p>Vet inte hur länge jag kämpade med defineEmits() och saker som dessa:</p>
                    <code style="display:block; margin: 1rem auto;">< Form :newGame="newGame" @submit="addGame" ></code>
                    <p>Förstod i efterhand att man behöver göra en slags "sändare" i barnkomponenten så den kan meddela
                        föräldrakomponenten vad som sker. Dels måste man definiera en emit för detta samt en funktion
                        som tar emot <u>vad</u> som sker och <u>vad</u> som påverkas.</p>

                    <p>Valde i slutändan att istället för att använda kortversionen :newGame så ville jag använda
                        v-bind:newGame istället. Blev lite tydligare för mig vad fasen jag gör där.</p>
                </li>
            </ul>
        </section>

        <section>
            <h2>Komma igång + installation</h2>
            <p>Jag följde <a href="https://vuejs.org/guide/quick-start.html">Vue.js officiella guide</a> för att komma
                igång. Ganska enkel installation. Skapade en ny mapp för projektet, öppnade den i VS Code och skrev i
                terminalen: <code>npm create vue@latest .</code></p>
            <p>Punkten lät mig installera projektet direkt i mappen istället för att ett projekt skulle skapas i ny mapp
                inuti mappen så att säga.</p>
            <p>Därefter fick jag välja namn, om det ska vara TS eller JS, Vue Router (för Single Page Application) med
                mera följt av <code>npm install</code> och slutligen <code>npm run dev</code> för att kunna se projektet
                under arbetets gång.</p>
        </section>
        <section>
            <h2>φ(．．) Reflektioner</h2>
            <p>Jag tror jag säger det varje gång vi testar något nytt: jag har blandade känslor. Å ena sidan tror jag,
                just nu i alla fall, att Vue.js är ganska användbart vad det gäller Single Page Application. Just nu
                föredrar
                jag Vue.js framför TypeScript (mer specifikt Angular). Jag gillar att se saker och ting ändras dynamiskt
                och att sidorna
                inte "klipper" när man går emellan dem, så att säga.
            </p>
            <p>Å andra sidan så fanns det flera saker som jag snavade på och tyckte var svårt (se avsnittet <i>Vad var
                    svårt</i>
                ovan). Som vanligt går det nog att åtgärda med mer övning och användning av Vue.js.
            </p>
            <p>Jag skulle inte ha något emot att arbeta mer med Vue.js... men då skulle jag vilja arbeta enbart med det
                för att lära mig ordentligt. Just nu har jag mest Googlat, kollat på YouTube, läst den officiella Vue
                dokuementationen
                och läst i forum hur folk har gjort utan att riktigt greppa syntaxen till 100%.
            </p>
        </section>
    </main>
</template>

<style scoped>
.notice {
    font-weight: bold;
    color: darkslateblue;
    margin: 0;
    padding: 0;
}

ul {
    line-height: 1.8;
}
</style>