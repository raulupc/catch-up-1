<script setup>
import headerContent from "./shared/presentation/components/header-content.vue";
import footerContent from "./shared/presentation/components/footer-content.vue";
import consumoAPIComponent from "./global-explorer/components/ConsumoAPI.component.vue";

</script>

<template>
  <header>
    <header-content></header-content>
  </header>

  <body>
  <consumo-a-p-i-component></consumo-a-p-i-component>
  </body>

  <footer>
    <footer-content></footer-content>
  </footer>

</template>

<style scoped>

</style>
