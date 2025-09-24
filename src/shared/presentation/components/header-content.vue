<script>
import {Button as PvButton} from "primevue";

export default {
  name: "header-content",
  components: {PvButton}
}
</script>

<template>

  <div class="principal">
    <div class="imagen">
      <img src="https://www.globalexplorer.com/img/logo.svg" alt="logo" width="100px" height="100px">
    </div>
    <div class="title">
      <h2>{{$t('global')}}</h2>
    </div>
    <div class="fin">
      <pv-button @click="$i18n.locale='en'" class="btn-en">EN</pv-button>
      <pv-button @click="$i18n.locale='es'" class="btn-en">ES</pv-button>
    </div>
  </div>

</template>

<style scoped>
.principal{
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 300px;
  background: linear-gradient(to left, #bc5300, #00378e);
  width: 1200px;
  border-radius: 20px;
}
.fin{
  display: flex ;
  gap: 20px;
}

</style>