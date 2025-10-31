<template>
  <transition name="fade">
    <div
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      @click.self="$emit('close')"
    >
      <div
        class="bg-gray-900 border rounded-2xl py-12 px-10 w-[90%] max-w-3xl overflow-y-auto max-h-[90vh] relative text-white flex flex-col md:flex-row items-center gap-6 shadow-[0_0_25px_rgba(255,255,255,0.1)]"
        :class="getTypeColor(pokemon.types[0], 'border')"
      >
        <button
          @click="$emit('close')"
          class="absolute top-3 right-6 text-gray-300 hover:text-white text-2xl font-bold"
        >
          ×
        </button>

        <PokemonBadge
          class="top-3 left-3"
          :bgClass="'bg-gray-700'"
          :textClass="'text-gray-300'"
        >
          #{{ pokemon.id }}
        </PokemonBadge>

        <div
          class="flex-shrink-0 flex justify-center items-center w-full md:w-1/2"
        >
          <PokemonImage
            :image="pokemon.image"
            :name="pokemon.name"
            container-class="w-60 h-60"
            image-class="w-50 h-50"
          />
        </div>

        <div
          class="text-center md:text-left flex flex-col items-center md:items-start gap-3 md:w-1/2 w-full"
        >
          <h2 class="text-3xl font-bold capitalize">{{ pokemon.name }}</h2>

          <div
            class="flex flex-wrap justify-center md:justify-start gap-4 text-gray-400 text-sm"
          >
            <p>
              Weight:
              <span class="text-gray-200"
                >{{ (pokemon.weight / 10).toFixed(1) }} kg</span
              >
            </p>
            <p>
              Height:
              <span class="text-gray-200"
                >{{ (pokemon.height / 10).toFixed(1) }} m</span
              >
            </p>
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

          <div class="mt-4 w-full">
            <h3
              class="font-semibold text-yellow-400 text-md mb-2 text-center md:text-left"
            >
              Abilities
            </h3>
            <ul class="flex flex-wrap gap-2 justify-center md:justify-start">
              <li
                v-for="a in limitedAbilities"
                :key="a"
                class="bg-gray-800 px-3 py-1 rounded-lg text-sm capitalize"
              >
                {{ a }}
              </li>
              <li
                v-if="extraAbilitiesCount > 0"
                class="bg-gray-800 px-3 py-1 rounded-lg text-sm text-italic"
              >
                +{{ extraAbilitiesCount }} more
              </li>
            </ul>
          </div>

          <div class="mt-4 w-full">
            <h3
              class="font-semibold text-yellow-400 text-md mb-2 text-center md:text-left"
            >
              Moves
            </h3>
            <div
              class="bg-gray-800 rounded-lg p-3 max-h-40 overflow-y-auto grid md:grid-cols-2 grid-cols-3 gap-2 text-sm"
            >
              <span
                v-for="m in limitedMoves"
                :key="m"
                class="capitalize text-gray-200 bg-gray-700/50 px-2 py-1 rounded"
              >
                {{ m }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import PokemonImage from "./PokemonImage.vue";
import PokemonBadge from "./PokemonBadge.vue";
import usePokemonTypeColors from "~/composables/usePokemonTypeColors";

const props = defineProps({
  pokemon: {
    type: Object,
    required: true
  }
});

console.log(props.pokemon);

const { getTypeColor } = usePokemonTypeColors();

const limitedAbilities = computed(
  () => props.pokemon.abilities?.slice(0, 3) ?? []
);

const extraAbilitiesCount = computed(() =>
  Math.max((props.pokemon.abilities?.length || 0) - 3, 0)
);

const limitedMoves = computed(() => props.pokemon.moves?.slice(0, 10) ?? []);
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
