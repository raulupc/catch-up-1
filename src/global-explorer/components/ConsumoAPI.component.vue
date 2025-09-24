<script>
import axios from "axios";
import {MachineAssembler} from "../services/machine.assembler.js";
import {Button as PvButton} from "primevue";
import { Card as PvCard } from "primevue";

export default {
  name: "ConsumoAPI.component",
  components:{
    PvButton,
    PvCard,
  },
  data(){
    return{
      info:[],
      error: null,
    };
  },
  methods:{
    async InvokeAPI(){
      try {
        const response = await axios.get('https://restcountries.com/v3.1/region/america');
        this.info = MachineAssembler.toEntitiesFromResponse(response);
      }
      catch(error){
        this.error = 'No se pudieron obtener los datos'
      }
    },

  },
};
</script>

<template>
  <div class="container">
    <div class="title">
      <h1>COUNTRIES</h1>
    </div>
    <div>
      <pv-button @click="InvokeAPI">PUSH</pv-button>

    </div>
    <div>

    </div>
    <div class="cards-container">
      <pv-card v-for="carta in info" :key="carta.id" class="card">
        <template #header>
          <img v-if="carta.flags" :src="carta.flags" alt="bandera" class="card-image"/>
        </template>
        <template #title>
          Pais: {{carta.name.common}}
        </template>
        <template #subtitle>
          Region: {{carta.region}}
        </template>
        <template #content>
          <p> <strong> Capital </strong> : {{carta.capital}}</p>
          <p> <strong> Population </strong> : {{carta.population}}</p>
          <p> <strong> Languages </strong> : {{carta.languages}}</p>
          <p> <strong> Currency </strong> : {{carta.currencies}}</p>
          <a :href="carta.maps.openStreetMaps" target="_blank">LINK MAPS</a>
        </template>

      </pv-card>
    </div>
  </div>
</template>

<style scoped>
.cards-container{
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  border-radius: 20px;
  gap: 30px;


}
.card{
  border-radius: 18px;
  width: 30%;
}
</style>