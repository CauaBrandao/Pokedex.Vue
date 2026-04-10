<template>
  <div>
    <h1>Pokedex Vue</h1>
    <PokemonList />
  </div>
</template>
<script>
import PokemonList from './components/PokemonList.vue';
export default { components:{ PokemonList } };
</script>