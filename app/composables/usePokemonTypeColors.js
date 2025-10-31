export default function usePokemonTypeColors() {
  const typeColors = {
    Grass: { border: "border-green-500", bg: "bg-green-500" },
    Poison: { border: "border-purple-500", bg: "bg-purple-500" },
    Fire: { border: "border-red-500", bg: "bg-red-500" },
    Water: { border: "border-blue-500", bg: "bg-blue-500" },
    Electric: { border: "border-yellow-400", bg: "bg-yellow-400" },
    Normal: { border: "border-gray-400", bg: "bg-gray-400" },
    Fairy: { border: "border-pink-400", bg: "bg-pink-400" },
    Psychic: { border: "border-pink-600", bg: "bg-pink-600" },
    Ghost: { border: "border-indigo-700", bg: "bg-indigo-700" },
    Ice: { border: "border-cyan-300", bg: "bg-cyan-300" },
    Dragon: { border: "border-indigo-500", bg: "bg-indigo-500" },
    Dark: { border: "border-gray-800", bg: "bg-gray-800" },
    Steel: { border: "border-gray-500", bg: "bg-gray-500" },
    Ground: { border: "border-yellow-600", bg: "bg-yellow-600" },
    Bug: { border: "border-lime-500", bg: "bg-lime-500" },
    Fighting: { border: "border-red-700", bg: "bg-red-700" },
    Rock: { border: "border-gray-600", bg: "bg-gray-600" },
    Flying: { border: "border-sky-300", bg: "bg-sky-300" }
  };

  function getTypeColor(type, kind = "bg", defaultColor = "bg-gray-700") {
    if (!typeColors[type]) return defaultColor;
    return kind === "border" ? typeColors[type].border : typeColors[type].bg;
  }

  return { getTypeColor };
}
