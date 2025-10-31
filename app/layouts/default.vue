<template>
  <div
    class="min-h-screen bg-gray-900 flex flex-col text-gray-800 transition-colors duration-300"
  >
    <main class="flex-1 mx-auto max-w-6xl px-4 py-10 w-full">
      <slot />
    </main>

    <footer
      class="border-t border-gray-700 bg-gray-900 py-4 text-center text-sm text-gray-500"
    >
      © {{ new Date().getFullYear() }} Pokedex - ZuhriDev — All rights reserved.
    </footer>
  </div>
</template>

<script setup></script>
