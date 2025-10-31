<template>
  <div class="flex items-center justify-center mt-10 gap-2 text-white mx-auto">
    <button
      class="px-3 py-1 rounded bg-gray-700 hover:bg-gray-600 disabled:opacity-40"
      :disabled="currentPage === 1"
      @click="$emit('update:page', currentPage - 1)"
    >
      Prev
    </button>

    <button
      v-for="page in pagesToShow"
      :key="page + '-btn'"
      class="px-3 py-1 rounded min-w-[40px]"
      :class="[
        page === currentPage
          ? 'bg-yellow-500 text-black cursor-default font-bold'
          : page === '...'
          ? 'bg-transparent text-gray-400 cursor-default select-none'
          : 'bg-gray-700 hover:bg-gray-600'
      ]"
      :disabled="page === currentPage || page === '...'"
      @click="page !== '...' && $emit('update:page', page)"
    >
      {{ page }}
    </button>

    <button
      class="px-3 py-1 rounded bg-gray-700 hover:bg-gray-600 disabled:opacity-40"
      :disabled="currentPage === totalPages"
      @click="$emit('update:page', currentPage + 1)"
    >
      Next
    </button>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  currentPage: { type: Number, required: true },
  totalPages: { type: Number, required: true }
});

const pagesToShow = computed(() => {
  const total = props.totalPages;
  const current = props.currentPage;
  const maxMiddle = 5;

  if (total <= maxMiddle) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  if (current <= 3) return [1, 2, 3, 4, "...", total];

  if (current >= total - 2)
    return [1, "...", total - 3, total - 2, total - 1, total];

  return [1, "...", current - 1, current, current + 1, "...", total];
});
</script>
