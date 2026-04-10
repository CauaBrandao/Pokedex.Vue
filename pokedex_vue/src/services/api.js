export default {
  async get(url){
    const res = await fetch('https://pokeapi.co/api/v2' + url);
    return res.json();
  }
};