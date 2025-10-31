<template>
  <transition name="fade">
    <div
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      @click.self="$emit('close')"
    >
      <div
        class="bg-gray-900 border border-gray-700 rounded-2xl py-12 px-10 w-[90%] max-w-3xl relative text-white flex flex-col md:flex-row items-center gap-6 shadow-[0_0_25px_rgba(255,255,255,0.1)]"
      >
        <button
          @click="$emit('close')"
          class="absolute top-3 right-6 text-gray-300 hover:text-white text-2xl font-bold"
        >
          ×
        </button>

        <div
          class="flex-shrink-0 flex justify-center items-center w-full md:w-1/2"
        >
          <PokemonImage :image="pokemon.image" :name="pokemon.name" container-class="w-60 h-60" image-class="w-50 h-50" />
        </div>

        <div
          class="text-center md:text-left flex flex-col items-center md:items-start gap-3 md:w-1/2"
        >
          <h2 class="text-3xl font-bold capitalize">{{ pokemon.name }}</h2>

          <div
            class="flex flex-wrap justify-center md:justify-start gap-4 text-gray-400 text-sm"
          >
            <p>Weight: <span class="text-gray-200">10 kg</span></p>
            <p>Height: <span class="text-gray-200">10 m</span></p>
          </div>

          <div
            class="flex flex-wrap justify-center md:justify-start gap-2 mt-2"
          >
            <span
              v-for="type in pokemon.types"
              :key="type"
              class="px-3 py-1 rounded-full bg-gray-700 text-sm capitalize"
            >
              {{ type }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import PokemonImage
 from './PokemonImage.vue';
const props = defineProps({
  pokemon: {
    type: Object,
    required: true
  }
});
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
