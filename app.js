let places = []; 
let placesContainer;

// ------------------ Загрузка данных ------------------
async function loadPlaces() {
    const res = await fetch("./data.json");
    places = await res.json();
    renderAll(); // рендерим все карточки при загрузке
}

// ------------------ Рендер карточек ------------------
function renderCards(data) {
    placesContainer.innerHTML = "";

    if (data.length === 0) {
        placesContainer.innerHTML = "<p>Избранное пусто</p>";
        return;
    }

    data.forEach(place => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${place.image}" alt="${place.name}">
            <h3>${place.name}</h3>
            <p>${place.description.slice(0, 60)}...</p>
            <div class="buttons">
                <button class="fav-btn" onclick="addToFav(${place.id})">В избранное</button>
                <button class="more-btn" onclick="openDetails(${place.id})">Подробнее</button>
            </div>
        `;
        placesContainer.appendChild(card);
    });
}

// ------------------ Добавление в избранное ------------------
function addToFav(id) {
    let fav = JSON.parse(localStorage.getItem("favorites")) || [];
    if (!fav.includes(id)) {
        fav.push(id);
        localStorage.setItem("favorites", JSON.stringify(fav));
        alert("Добавлено в избранное!");
    }
}

// ------------------ Открытие страницы "Подробнее" ------------------
function openDetails(id) {
    const place = places.find(p => p.id === id);
    history.pushState({ page: "details", id }, "", `#place-${id}`);

    const content = document.getElementById("content");
    content.innerHTML = `
        <div class="details">
            <h2>${place.name}</h2>
            <img src="${place.image}" class="details-img">
            <p>${place.description}</p>
            <button class="back-btn" onclick="goBack()">Назад</button>
        </div>
    `;
}

// ------------------ Показ Избранного ------------------
function showFavorites() {
    const favIds = JSON.parse(localStorage.getItem("favorites")) || [];
    const favPlaces = places.filter(p => favIds.includes(p.id));
    history.pushState({ page: "favorites" }, "", "#favorites");

    const content = document.getElementById("content");
    content.innerHTML = `
        <div id="cards" class="grid"></div>
        <button class="back-btn" onclick="renderAll()" style="margin:20px;">Назад</button>
    `;
    placesContainer = document.getElementById("cards");
    renderCards(favPlaces);
}

// ------------------ Возврат назад ------------------
function goBack() {
    history.back();
}

// ------------------ Рендер всего списка ------------------
function renderAll() {
    const content = document.getElementById("content");
    content.innerHTML = `<div id="cards" class="grid"></div>`;
    placesContainer = document.getElementById("cards");
    renderCards(places);
}

// ------------------ Обработчик истории ------------------
window.onpopstate = function(event) {
    const state = event.state;
    if (!state) {
        renderAll();
    } else if (state.page === "favorites") {
        showFavorites();
    } else if (state.page === "details") {
        openDetails(state.id);
    }
};

// ------------------ Привязка кнопки Избранное ------------------
document.getElementById("fav-btn").addEventListener("click", showFavorites);

// ------------------ Запуск ------------------
loadPlaces();
