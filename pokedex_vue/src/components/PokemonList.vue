<template>
  <div>
    <h2>Pokémons</h2>
    <div v-for="p in pokemons" :key="p.name">
      <p>{{ p.name }}</p>
    </div>
  </div>
</template>
<script>
import api from '../services/api';
export default {
  data(){ return { pokemons:[] } },
  async mounted(){
    const res = await api.get('/pokemon?limit=30');
    this.pokemons = res.results;
  }
}
</script>