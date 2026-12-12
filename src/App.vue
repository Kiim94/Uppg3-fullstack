<script setup>
import Navigation from "./components/Navigation.vue"
import Footer from "./components/Footer.vue";
</script>

<template>
  <div class="page-container">
    <Navigation></Navigation>

    <router-view></router-view>

    <Footer></Footer>
  </div>
</template>

<style>
.page-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}
</style>
