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

    <div v-if="loading" class="text-center text-gray-400 text-lg py-10">
      Loading Pokémons...
    </div>

    <div v-else-if="error" class="text-center text-red-400 py-6">
      {{ error }}
    </div>

    <template v-else>
      <div class="grid grid-cols-5 gap-6">
        <PokemonCard
          v-for="pokemon in pokemons"
          :key="pokemon.id"
          :pokemon="pokemon"
        />
      </div>

      <PokemonPagination
        v-if="totalPages > 1"
        class="mt-10"
        :current-page="currentPage"
        :total-pages="totalPages"
        @update:page="handlePageChange"
      />
    </template>

    <PokemonModal v-if="isOpen" :pokemon="selectedPokemon" @close="close" />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import PokemonCard from "~/componentes/PokemonCard.vue";
import PokemonModal from "~/componentes/PokemonModal.vue";
import PokemonPagination from "~/componentes/PokemonPagination.vue";
import usePokemonModal from "~/composables/usePokemonModal";

const pokemons = ref([]);
const loading = ref(true);
const error = ref(null);

const currentPage = ref(1);
const perPage = 10;
const totalPokemons = 151;

const totalPages = computed(() => Math.ceil(totalPokemons / perPage));

const { isOpen, selectedPokemon, openModal, close } = usePokemonModal();

const cache = new Map();

async function fetchPokemons(page = 1) {
  try {
    loading.value = true;
    error.value = null;

    if (cache.has(page)) {
      pokemons.value = cache.get(page);
      loading.value = false;
      return;
    }

    const offset = (page - 1) * perPage;

    if (offset >= totalPokemons) return;

    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon?limit=${perPage}&offset=${offset}`
    );
    const data = await response.json();

    const results = data.results.slice(
      0,
      Math.min(perPage, totalPokemons - offset)
    );

    const detailed = await Promise.all(
      results.map(async (p) => {
        const res = await fetch(p.url);
        const d = await res.json();
        return {
          id: d.id,
          name: d.name.charAt(0).toUpperCase() + d.name.slice(1),
          image:
            d.sprites.other["dream_world"].front_default ||
            d.sprites.other["official-artwork"].front_default,
          types: d.types.map((t) => t.type.name),
          weight: d.weight,
          height: d.height,
          abilities: d.abilities.map((t) => t.ability.name),
          moves: d.moves.map((t) => t.move.name)
        };
      })
    );

    pokemons.value = detailed;
    cache.set(page, detailed);
  } catch (err) {
    error.value = "Failed to fetch";
  } finally {
    loading.value = false;
  }
}

function handlePageChange(page) {
  if (page !== currentPage.value) {
    currentPage.value = page;
    fetchPokemons(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

onMounted(() => fetchPokemons(currentPage.value));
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
