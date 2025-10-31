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
import { MAX_POKEMONS } from "~/constans/pokemons";

const pokemons = ref([]);
const loading = ref(true);
const error = ref(null);

const currentPage = ref(1);
const perPage = 10;
const totalPages = computed(() => Math.ceil(MAX_POKEMONS / perPage));

const { isOpen, selectedPokemon, close } = usePokemonModal();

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

    const results = await $fetch("/api/pokemons", {
      params: { page, perPage }
    });

    pokemons.value = results.pokemons;
    cache.set(page, results.pokemons);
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

onMounted(() => {
  fetchPokemons(currentPage.value);
});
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
