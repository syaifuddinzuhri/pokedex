<template>
  <article
    @click="openModal()"
    class="relative cursor-pointer group rounded-2xl shadow-md p-5 flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-1 border-2 hover:shadow-[0_0_25px_rgba(255,255,255,0.1)]"
    :class="getTypeColor(types[0], 'border')"
  >
    <PokemonBadge
      class="top-3 left-3"
      :bgClass="'bg-gray-700'"
      :textClass="'text-gray-300'"
    >
      #{{ id }}
    </PokemonBadge>

    <PokemonBadge
      class="top-3 right-3 w-4 h-4 rounded-full opacity-70 group-hover:opacity-100 transition-transform duration-300"
      :bgClass="getTypeColor(types[0], 'bg')"
    >
    </PokemonBadge>

    <PokemonImage :image="image" :name="name" />

    <h3 class="text-lg font-semibold text-white tracking-wide">{{ name }}</h3>

    <div class="flex items-center justify-center gap-10 my-4">
      <div>
        <p class="text-gray-500 text-sm">Weight</p>
        <p class="text-gray-100">10 kg</p>
      </div>
      <div>
        <p class="text-gray-500 text-sm">Height</p>
        <p class="text-gray-100">10 m</p>
      </div>
    </div>

    <PokemonTypes :types="types" />
  </article>
</template>

<script setup>
import PokemonBadge from "./PokemonBadge.vue";
import PokemonImage from "./PokemonImage.vue";
import PokemonTypes from "./PokemonTypes.vue";
import usePokemonTypeColors from "~/composables/usePokemonTypeColors";
import usePokemonModal from "~/composables/usePokemonModal";

const props = defineProps({
  id: Number,
  name: String,
  image: String,
  types: Array
});

const { getTypeColor } = usePokemonTypeColors();

const { open } = usePokemonModal();

function openModal() {
  open({
    id: props.id,
    name: props.name,
    image: props.image,
    types: props.types
  });
}
</script>
