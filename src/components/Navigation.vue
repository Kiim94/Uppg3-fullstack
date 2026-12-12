<template>
    <nav>

        <router-link to="/">HEM</router-link>

        <router-link to="/interest">INTRESSE</router-link>

        <router-link to="/thoughts">TANKAR</router-link>

        <router-link to="/practice">ÖVNING</router-link>

    </nav>
</template>

<style>
nav {
    font-size: 1.4rem;
    background-color: darkslateblue;
    padding: 1rem;
    display: flex;
    justify-content: center;
    gap: 2rem;
}

nav a {
    text-decoration: none;
    color: #ffd3ac;
    padding: 0.5rem 1rem;
    border-radius: 10px;
    transition: 0.3s ease;
}

a:hover {
    color: #ccb39e;
    background-color: rgb(93, 80, 177);

}

@media (max-width:750px) {
    nav {
        gap: 0.5rem;
    }
}
</style>