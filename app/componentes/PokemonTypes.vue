<template>
  <div class="flex flex-wrap justify-center gap-2">
    <span
      v-for="type in types"
      :key="type"
      class="text-xs font-medium px-2 py-1 rounded-full text-gray-100 capitalize bg-gray-500"
    >
      {{ type }}
    </span>
  </div>
</template>

<script setup>
import usePokemonTypeColors from "~/composables/usePokemonTypeColors";

const props = defineProps({
  types: Array
});

const { getTypeColor } = usePokemonTypeColors();
</script>
