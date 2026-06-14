function buscarPokemon(event) {
  event.preventDefault(); // evita que recargue el form

  const input = document.getElementById("pokemonInput").value.toLowerCase();

  fetch(`https://pokeapi.co/api/v2/pokemon/${input}`)
    .then(response => {
      if (!response.ok) { 
        throw new Error("Pokemon no encontrado");
      }
      return response.json();
    })
    .then(data => {
      mostrarPokemon(data);
    })
    .catch(error => {
      alert(error.message);
    });
}

function mostrarPokemon(data) {
  // Imagen
  document.getElementById("imagenPokemon").src = data.sprites.front_default;

  // Nombre
  document.getElementById("nombre").textContent = data.name.toUpperCase();

  // Tipos
  const tipos = data.types.map(t => t.type.name).join(", "); //Esto vuelve a texto los tipos de cada pokemon 
  // y en caso de ser dos les crea un espacio entre los dos 
  document.getElementById("tipo").textContent = tipos;

  // Stats
  document.getElementById("hp").textContent = data.stats[0].base_stat;
  document.getElementById("ataque").textContent = data.stats[1].base_stat;
  document.getElementById("defensa").textContent = data.stats[2].base_stat;
  document.getElementById("ataqueEspecial").textContent = data.stats[3].base_stat;
  document.getElementById("defensaEspecial").textContent = data.stats[4].base_stat;
  document.getElementById("velocidad").textContent = data.stats[5].base_stat;
}