export default function usePokemonTypeColors() {
  const typeColors = {
    grass: { border: "border-green-500", bg: "bg-green-500" },
    poison: { border: "border-purple-500", bg: "bg-purple-500" },
    fire: { border: "border-red-500", bg: "bg-red-500" },
    water: { border: "border-blue-500", bg: "bg-blue-500" },
    electric: { border: "border-yellow-400", bg: "bg-yellow-400" },
    normal: { border: "border-gray-400", bg: "bg-gray-400" },
    fairy: { border: "border-pink-400", bg: "bg-pink-400" },
    psychic: { border: "border-pink-600", bg: "bg-pink-600" },
    ghost: { border: "border-indigo-700", bg: "bg-indigo-700" },
    ice: { border: "border-cyan-300", bg: "bg-cyan-300" },
    dragon: { border: "border-indigo-500", bg: "bg-indigo-500" },
    dark: { border: "border-gray-800", bg: "bg-gray-800" },
    steel: { border: "border-gray-500", bg: "bg-gray-500" },
    ground: { border: "border-yellow-600", bg: "bg-yellow-600" },
    bug: { border: "border-lime-500", bg: "bg-lime-500" },
    fighting: { border: "border-red-700", bg: "bg-red-700" },
    rock: { border: "border-gray-600", bg: "bg-gray-600" },
    flying: { border: "border-sky-300", bg: "bg-sky-300" }
  };

  function getTypeColor(type, kind = "bg", defaultColor = "bg-gray-700") {
    if (!type) return defaultColor;
    const key = type.toLowerCase();
    const color = typeColors[key];
    return color?.[kind] || defaultColor;
  }

  return { getTypeColor };
}
