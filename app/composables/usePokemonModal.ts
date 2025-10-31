import { ref } from "vue";

const isOpen = ref(false);
const selectedPokemon = ref(null);

export default function usePokemonModal() {
  function open(pokemon: any) {
    selectedPokemon.value = pokemon;
    isOpen.value = true;
  }

  function close() {
    isOpen.value = false;
    selectedPokemon.value = null;
  }

  return {
    isOpen,
    selectedPokemon,
    open,
    close
  };
}
