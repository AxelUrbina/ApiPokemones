document.addEventListener('DOMContentLoaded', () => {
    CargarPokemons();
});

// Función principal que inicia la carga de datos
async function CargarPokemons() {
    try {
        const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=10");
        if (!response.ok) {
            throw new Error('No se pudo cargar la lista de Pokémon.');
        }
        const data = await response.json();
        
        for (const pokemon of data.results) {
            await ObtenerDatosPokemon(pokemon.url);
        }
    } catch (error) {
        console.error("Error al cargar la lista de Pokémon:", error);
    }
}

// Función que obtiene los datos detallados de un Pokémon individual
async function ObtenerDatosPokemon(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('No se pudo cargar los datos del Pokémon.');
        }
        const pokemonData = await response.json();
        CrearTarjetaPokemon(pokemonData);
    } catch (error) {
        console.error("Error al obtener datos del Pokémon:", error);
    }
}

// Función que crea la tarjeta HTML y la añade al DOM
function CrearTarjetaPokemon(pokemon) {
    const container = document.getElementById('pokemon-container');

    // Crea el div para la tarjeta completa
    const pokemonCard = document.createElement('div');
    pokemonCard.classList.add('pokemon-card');

    // Crea el elemento de imagen
    const pokemonImage = document.createElement('img');
    pokemonImage.src = pokemon.sprites.front_default;
    pokemonImage.alt = pokemon.name;

    // Crea el h2 para el nombre
    const pokemonName = document.createElement('h2');
    pokemonName.textContent = pokemon.name;
    
    // Crea el p para los tipos
    const pokemonTypes = document.createElement('p');
    // Mapea los tipos y los une en una cadena
    const typesText = pokemon.types.map(type => type.type.name).join(', ');
    pokemonTypes.textContent = `Tipo(s): ${typesText}`;
    
    // Añade todos los elementos a la tarjeta
    pokemonCard.appendChild(pokemonImage);
    pokemonCard.appendChild(pokemonName);
    pokemonCard.appendChild(pokemonTypes);

    // Añade la tarjeta completa al contenedor
    container.appendChild(pokemonCard);
}