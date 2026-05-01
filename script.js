/*const container = document.getElementById("pokemonContainer");
const searchInput = document.getElementById("searchInput");
const typeFilter = document.getElementById("typeFilter");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageNumber = document.getElementById("pageNumber");

let currentPage = 1;
let limit = 20;

let allPokemon = [];
let filteredPokemon = [];


// Load Pokémon Types

async function loadTypes() {

const res = await fetch("https://pokeapi.co/api/v2/type");
const data = await res.json();

data.results.forEach(type => {

const option = document.createElement("option");

option.value = type.name;
option.textContent = type.name;

typeFilter.appendChild(option);

});

}


// Load Pokémon List

async function loadPokemon() {

const offset = (currentPage - 1) * limit;

const res = await fetch(
`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
);

const data = await res.json();

allPokemon = data.results;

displayPokemon(allPokemon);

pageNumber.textContent = currentPage;

}


// Display Pokémon
container.innerHTML =
"<h2>Loading Pokémon...</h2>";
container.innerHTML = "Loading Pokémon...";

async function displayPokemon(pokemonList) {

container.innerHTML = "";

for (let pokemon of pokemonList) {

const res = await fetch(pokemon.url);
const data = await res.json();

const types = data.types
.map(t => t.type.name)
.join(", ");

const card = document.createElement("div");

card.classList.add("card");
const star = data.id === 25 ? "⭐" : "";


card.innerHTML = `
<h3>${data.name}</h3>
${star}
<img src="${data.sprites.front_default}">

<p>${types}</p>
`;
let favorites =
JSON.parse(localStorage.getItem("favorites")) || [];

function isFavorite(name) {

return favorites.includes(name);

}

function toggleFavorite(name, starBtn) {

if (favorites.includes(name)) {

favorites =
favorites.filter(p => p !== name);

starBtn.textContent = "☆";

} else {

favorites.push(name);

starBtn.textContent = "⭐";

}

localStorage.setItem(
"favorites",
JSON.stringify(favorites)
);

}
container.appendChild(card);

}

}


// Search Pokémon

searchInput.addEventListener("input", async () => {

const searchValue = searchInput.value.toLowerCase();

const results = allPokemon.filter(p =>
p.name.includes(searchValue)
);

displayPokemon(results);

});


// Filter Pokémon

typeFilter.addEventListener("change", async () => {

const selectedType = typeFilter.value;

if (selectedType === "") {

displayPokemon(allPokemon);
return;

}

const res = await fetch(
`https://pokeapi.co/api/v2/type/${selectedType}`
);

const data = await res.json();

const pokemonNames = data.pokemon
.map(p => p.pokemon.name);

const filtered = allPokemon.filter(p =>
pokemonNames.includes(p.name)
);

displayPokemon(filtered);

});


// Pagination

nextBtn.addEventListener("click", () => {

currentPage++;
loadPokemon();

});

prevBtn.addEventListener("click", () => {

if (currentPage > 1) {

currentPage--;
loadPokemon();

}

});


// Start App

loadTypes();
loadPokemon();*/

const container =
document.getElementById("pokemonContainer");

const searchInput =
document.getElementById("searchInput");

const typeFilter =
document.getElementById("typeFilter");

const prevBtn =
document.getElementById("prevBtn");

const nextBtn =
document.getElementById("nextBtn");

const pageNumber =
document.getElementById("pageNumber");

/* Modal */

const modal =
document.getElementById("pokemonModal");

const modalDetails =
document.getElementById("modalDetails");

const closeBtn =
document.querySelector(".close");

/* Close modal */

if (closeBtn) {

closeBtn.onclick = () => {

modal.style.display = "none";

};

}

/* Favorites */

let favorites =
JSON.parse(
localStorage.getItem("favorites")
) || [];

function isFavorite(name) {

return favorites.includes(name);

}

function toggleFavorite(name, starBtn) {

if (favorites.includes(name)) {

favorites =
favorites.filter(p => p !== name);

starBtn.textContent = "☆";

} else {

favorites.push(name);

starBtn.textContent = "⭐";

}

localStorage.setItem(
"favorites",
JSON.stringify(favorites)
);

}

/* Pagination */

let currentPage = 1;

const limit = 20;

/* Capitalize */

function capitalize(name) {

return name.charAt(0).toUpperCase()
+ name.slice(1);

}

/* Fetch Pokémon */

async function fetchPokemon() {

container.innerHTML =
"<h2>Loading...</h2>";

const offset =
(currentPage - 1) * limit;

const res = await fetch(
`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
);

const data = await res.json();

displayPokemon(data.results);

pageNumber.textContent =
`Page ${currentPage}`;

}

/* Display Pokémon */

async function displayPokemon(pokemonList) {

container.innerHTML = "";

for (let pokemon of pokemonList) {

const res =
await fetch(pokemon.url);

const data =
await res.json();

/* Types */

const types =
data.types
.map(t => t.type.name)
.join(", ");

/* Main Type */

const mainType =
data.types[0].type.name;

/* Favorite Star */

const star =
isFavorite(data.name)
? "⭐"
: "☆";

/* Create Card */

const card =
document.createElement("div");

card.classList.add("card");
card.classList.add(mainType);

/* Card HTML */

card.innerHTML = `

<button class="fav-btn">
${star}
</button>

<h3>
${capitalize(data.name)}
</h3>

<img src="
${data.sprites.front_default}
">

<p>${types}</p>

`;

/* Favorite Click */

const favBtn =
card.querySelector(".fav-btn");

favBtn.addEventListener(
"click",
(e) => {

e.stopPropagation();

toggleFavorite(
data.name,
favBtn
);

}
);

/* Detail Modal */

card.addEventListener(
"click",
() => {

modal.style.display =
"block";

const hp =
data.stats[0].base_stat;

const attack =
data.stats[1].base_stat;

const defense =
data.stats[2].base_stat;

const abilities =
data.abilities
.map(a => a.ability.name)
.join(", ");

modalDetails.innerHTML = `

<h2>
${capitalize(data.name)}
</h2>

<img src="
${data.sprites.front_default}
">

<p><b>HP:</b> ${hp}</p>

<p><b>Attack:</b> ${attack}</p>

<p><b>Defense:</b> ${defense}</p>

<p><b>Abilities:</b>
${abilities}
</p>

<p><b>Height:</b>
${data.height}
</p>

<p><b>Weight:</b>
${data.weight}
</p>

`;

}
);

container.appendChild(card);

}

}

/* Search */

searchInput.addEventListener(
"input",
() => {

const value =
searchInput.value
.toLowerCase();

const cards =
document.querySelectorAll(".card");

cards.forEach(card => {

const name =
card.querySelector("h3")
.textContent
.toLowerCase();

card.style.display =
name.includes(value)
? "block"
: "none";

});

}
);

/* Filter */

typeFilter.addEventListener(
"change",
() => {

const selectedType =
typeFilter.value;

const cards =
document.querySelectorAll(".card");

cards.forEach(card => {

if (selectedType === "all") {

card.style.display =
"block";

return;

}

if (
card.classList.contains(
selectedType
)
) {

card.style.display =
"block";

} else {

card.style.display =
"none";

}

});

}
);

/* Pagination */

prevBtn.addEventListener(
"click",
() => {

if (currentPage > 1) {

currentPage--;

fetchPokemon();

}

}
);

nextBtn.addEventListener(
"click",
() => {

currentPage++;

fetchPokemon();

}
);

/* Close modal outside */

window.onclick = function(event) {

if (event.target === modal) {

modal.style.display =
"none";

}

};

/* First Load */

fetchPokemon();