<template>
  <div
    :class="[
      'absolute rounded-full px-2 py-0.5 text-xs font-semibold',
      bgClass,
      textClass,
      extraClass
    ]"
  >
    <slot />
  </div>
</template>

<script setup>
const props = defineProps({
  bgClass: { type: String, default: "bg-gray-700" },
  textClass: { type: String, default: "text-gray-300" },
  extraClass: { type: String, default: "" }
});
</script>
