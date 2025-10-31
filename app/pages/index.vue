<template>
  <div class="w-full">
    <div class="text-center mb-10">
      <img
        src="~assets/img/logo-pokemon.png"
        class="w-[240px] mx-auto"
        alt=""
      />
      <div class="flex items-center justify-center gap-3 -mt-4">
        <img
          src="~assets/img/pokeball.png"
          class="w-10 h-10 animate-float"
          alt=""
        />
        <h5 class="text-white text-3xl font-lilita">Pokedex</h5>
      </div>
    </div>
    <div class="grid grid-cols-5 gap-6">
      <PokemonCard
        v-for="pokemon in pokemons"
        :key="pokemon.id"
        :id="pokemon.id"
        :name="pokemon.name"
        :image="pokemon.image"
        :types="pokemon.types"
      />
    </div>
  </div>

  <PokemonModal v-if="isOpen" :pokemon="selectedPokemon" @close="close" />
</template>

<script setup>
import { ref } from "vue";
import PokemonCard from "~/componentes/PokemonCard.vue";
import PokemonModal from "~/componentes/PokemonModal.vue";

const props = defineProps({
  pokemons: {
    type: Array,
    default: () => null
  }
});

const samplePokemons = [
  {
    id: 1,
    name: "Bulbasaur",
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/1.svg",
    types: ["Grass", "Poison"]
  },
  {
    id: 4,
    name: "Charmander",
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/2.svg",
    types: ["Fire"]
  },
  {
    id: 7,
    name: "Squirtle",
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/2.svg",
    types: ["Water"]
  },
  {
    id: 25,
    name: "Pikachu",
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/2.svg",
    types: ["Electric"]
  },
  {
    id: 39,
    name: "Jigglypuff",
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/2.svg",
    types: ["Normal", "Fairy"]
  },
  {
    id: 52,
    name: "Meowth",
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/2.svg",
    types: ["Normal"]
  },
  {
    id: 133,
    name: "Eevee",
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/2.svg",
    types: ["Normal"]
  },
  {
    id: 150,
    name: "Mewtwo",
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/2.svg",
    types: ["Psychic"]
  },
  {
    id: 151,
    name: "Mew",
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/2.svg",
    types: ["Psychic"]
  },
  {
    id: 94,
    name: "Gengar",
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/2.svg",
    types: ["Ghost", "Poison"]
  }
];

const pokemons = ref(
  props.pokemons && props.pokemons.length === 10
    ? props.pokemons
    : samplePokemons
);

const { isOpen, selectedPokemon, close } = usePokemonModal();
</script>

<style scoped>
@media (max-width: 1024px) {
  .grid-cols-5 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
@media (max-width: 768px) {
  .grid-cols-5 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
