<template>
  <div
    class="relative flex items-center justify-center mt-2 mb-3"
    :class="['w-36 h-36', containerClass]"
  >
    <div
      class="absolute inset-0 rounded-full bg-gradient-to-b from-gray-500/40 to-transparent"
    ></div>

    <div
      class="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.6)_0%,transparent_70%)] blur-2xl"
    ></div>

    <img
      :src="image"
      :alt="name"
      class="relative object-cover drop-shadow-lg -mb-5"
      :class="[imageClass || 'w-28 h-28']"
      loading="lazy"
    />
  </div>
</template>

<script setup>
const props = defineProps({
  image: { type: String, required: true },
  name: { type: String, required: true },
  containerClass: { type: String, default: "" },
  imageClass: { type: String, default: "" }
});
</script>
