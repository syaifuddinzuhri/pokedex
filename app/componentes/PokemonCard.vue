<template>
  <article
    @click="openModal()"
    class="bg-gray-800 relative cursor-pointer group rounded-2xl shadow-md p-5 flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-1 border-2 hover:shadow-[0_0_25px_rgba(255,255,255,0.2)]"
    :class="getTypeColor(pokemon.types[0], 'border')"
  >
    <PokemonBadge
      class="top-3 left-3"
      :bgClass="'bg-gray-700'"
      :textClass="'text-gray-300'"
    >
      #{{ pokemon.id }}
    </PokemonBadge>

    <PokemonBadge
      class="top-3 right-3 w-4 h-4 rounded-full opacity-70 group-hover:opacity-100 transition-transform duration-300"
      :bgClass="getTypeColor(pokemon.types[0], 'bg')"
    >
    </PokemonBadge>

    <PokemonImage :image="pokemon.image" :name="pokemon.name" />

    <h3 class="text-lg font-semibold text-white tracking-wide">{{ pokemon.name }}</h3>

    <div class="flex items-center justify-center gap-10 my-4">
      <div>
        <p class="text-gray-500 text-sm">Weight</p>
        <p class="text-gray-100">{{ (pokemon.weight / 10).toFixed(1) }} kg</p>
      </div>
      <div>
        <p class="text-gray-500 text-sm">Height</p>
        <p class="text-gray-100">{{ (pokemon.height / 10).toFixed(1) }} m</p>
      </div>
    </div>

    <PokemonTypes :types="pokemon.types" />
  </article>
</template>

<script setup>
import PokemonBadge from "./PokemonBadge.vue";
import PokemonImage from "./PokemonImage.vue";
import PokemonTypes from "./PokemonTypes.vue";
import usePokemonTypeColors from "~/composables/usePokemonTypeColors";
import usePokemonModal from "~/composables/usePokemonModal";

const props = defineProps({
  pokemon: {
    type: Object,
    required: true
  }
});

const { getTypeColor } = usePokemonTypeColors();

const { open } = usePokemonModal();

function openModal() {
  open(props.pokemon);
}
</script>
