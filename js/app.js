// ==========================================
// DEAR SANTA - CHRISTMAS WISHLIST 2026
// ==========================================


// ===== ELEMENTOS =====

const openGiftForm = document.getElementById("openGiftForm");
const closeGiftForm = document.getElementById("closeGiftForm");
const giftForm = document.getElementById("giftForm");
const giftGrid = document.querySelector(".gift-grid");


// ===== DATOS GUARDADOS =====

let gifts = JSON.parse(
    localStorage.getItem("dearSantaGifts") || "[]"
);

let favorites = JSON.parse(
    localStorage.getItem("dearSantaFavorites") || "[]"
);

let editingGiftId = null;
// ===== ESTADO DE FILTROS =====

let showOnlyFavorites = false;

// ===== ELIMINAR REGALOS DUPLICADOS =====

const uniqueGiftNames = new Set();

gifts = gifts.filter(gift => {
    const key =
        gift.name.trim().toLowerCase() +
        "|" +
        gift.category.trim().toLowerCase();

    if (uniqueGiftNames.has(key)) {
        return false;
    }

    uniqueGiftNames.add(key);
    return true;
});

localStorage.setItem(
    "dearSantaGifts",
    JSON.stringify(gifts)
);


// ===== GUARDAR DATOS =====

function saveGifts() {
    localStorage.setItem(
        "dearSantaGifts",
        JSON.stringify(gifts)
    );
}

function saveFavorites() {
    localStorage.setItem(
        "dearSantaFavorites",
        JSON.stringify(favorites)
    );
}


// ===== ABRIR Y CERRAR FORMULARIO =====

openGiftForm.addEventListener("click", () => {
    editingGiftId = null;
    giftForm.reset();

    giftForm.hidden = false;

    giftForm.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

closeGiftForm.addEventListener("click", () => {
    giftForm.hidden = true;
    giftForm.reset();
    editingGiftId = null;
});


// ===== SISTEMA DE FAVORITOS =====

function activateFavorite(button, id) {

    button.classList.toggle(
        "active",
        favorites.includes(id)
    );

    button.textContent = favorites.includes(id)
        ? "♥️"
        : "♡";

    button.addEventListener("click", () => {

        if (favorites.includes(id)) {
            favorites = favorites.filter(item => item !== id);
        } else {
            favorites.push(id);
        }

        saveFavorites();
        applyGiftFilters();
        updateGiftStats();
        button.classList.toggle(
            "active",
            favorites.includes(id)
        );

        button.textContent = favorites.includes(id)
            ? "♥️"
            : "♡";
    });
}


// ===== FAVORITOS DE LAS TARJETAS INICIALES =====

document.querySelectorAll(".gift-card").forEach((card, index) => {
card.dataset.giftId = "static-" + index;
    const button = card.querySelector(".favorite-button");

    if (button) {
        activateFavorite(button, "static-" + index);
    }

});


// ===== CREAR TARJETA DE REGALO =====

function createGiftCard(gift) {

    const card = document.createElement("article");
    card.className = "gift-card";
    card.dataset.giftId = gift.id;

    // Imagen
    const image = document.createElement("div");
    image.className = "gift-image gift-three";

    if (gift.image) {
        image.style.backgroundImage = `url("${gift.image}")`;
        image.style.backgroundSize = "cover";
        image.style.backgroundPosition = "center";
    }

    // Decoración
    const decoration = document.createElement("span");
    decoration.textContent = "✧";

    // Categoría
    const category = document.createElement("span");
    category.className = "gift-category";
    category.textContent = gift.category.toUpperCase();

    // Emoji
    const emoji = document.createElement("span");
    emoji.className = "gift-emoji";
    emoji.textContent = gift.image ? "" : "🎁";

    // Favoritos
    const favorite = document.createElement("button");
    favorite.className = "favorite-button";
    favorite.setAttribute("aria-label", "Marcar favorito");

    activateFavorite(favorite, gift.id);

    image.append(decoration, category, emoji, favorite);

    // Información
    const info = document.createElement("div");
    info.className = "gift-info";

    const number = document.createElement("p");
    number.className = "gift-number";
    number.textContent = "MY WISHES";

    const name = document.createElement("h3");
    name.textContent = gift.name;

    const description = document.createElement("p");
    description.textContent =
        gift.description || "Un deseo especial para Navidad.";

    // Precio y prioridad
    const bottom = document.createElement("div");
    bottom.className = "gift-bottom";

    const price = document.createElement("span");
    price.textContent = gift.price
        ? "Precio: S/ " + gift.price
        : "Precio: por definir";

    const priority = document.createElement("span");
    priority.className = "priority";
    priority.textContent = "★ " + gift.priority + " prioridad";

    bottom.append(price, priority);

    // Botón editar
    const editButton = document.createElement("button");
    editButton.textContent = "✎ EDITAR";
    editButton.className = "edit-gift-button";

    editButton.addEventListener("click", () => {

        editingGiftId = gift.id;

        document.getElementById("giftName").value = gift.name;
        document.getElementById("giftCategory").value = gift.category;
        document.getElementById("giftDescription").value = gift.description || "";
        document.getElementById("giftPrice").value = gift.price || "";
        document.getElementById("giftPriority").value = gift.priority;
        document.getElementById("giftImage").value = gift.image || "";

        giftForm.hidden = false;

        giftForm.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });

    // Botón eliminar
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "🗑️ ELIMINAR";
    deleteButton.className = "delete-gift-button";

    deleteButton.addEventListener("click", () => {

        const deleteModal = document.getElementById("deleteModal");
        const cancelDelete = document.getElementById("cancelDelete");
        const confirmDelete = document.getElementById("confirmDelete");

        deleteModal.hidden = false;

        cancelDelete.onclick = () => {
            deleteModal.hidden = true;
        };

        confirmDelete.onclick = () => {

            deleteModal.hidden = true;

            gifts = gifts.filter(item => item.id !== gift.id);
            favorites = favorites.filter(item => item !== gift.id);

            saveGifts();
            saveFavorites();

            card.remove();

            applyGiftFilters();
            updateGiftStats();

            if (editingGiftId === gift.id) {
                editingGiftId = null;
                giftForm.reset();
                giftForm.hidden = true;
            }
        };
    });

    // Agregar elementos a la tarjeta
    info.append(
        number,
        name,
        description,
        bottom,
        editButton,
        deleteButton
    );

    card.append(image, info);

    giftGrid.appendChild(card);
}

// ===== MOSTRAR REGALOS GUARDADOS =====

gifts.forEach(gift => {
    createGiftCard(gift);
});


// ===== GUARDAR O EDITAR REGALOS =====

giftForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const gift = {

        id: editingGiftId || "gift-" + Date.now(),

        name: document.getElementById("giftName").value.trim(),

        category: document.getElementById("giftCategory").value,

        description: document.getElementById("giftDescription").value.trim(),

        price: document.getElementById("giftPrice").value,

        priority: document.getElementById("giftPriority").value,

        image: document.getElementById("giftImage").value.trim()

    };


    // Validar campos obligatorios

    if (!gift.name || !gift.category) {
        alert("Completa el nombre y la categoría del regalo.");
        return;
    }


    // Si estamos editando

    if (editingGiftId) {

        const index = gifts.findIndex(
            item => item.id === editingGiftId
        );

        if (index !== -1) {

            gifts[index] = gift;

            const oldCard = giftGrid.querySelector(
                `[data-gift-id = "${editingGiftId}"]`
            );

            if (oldCard) {
                oldCard.remove();
            }

        }

        editingGiftId = null;

    } else {

        // Si es un regalo nuevo

        gifts.push(gift);

    }


    // Guardar y actualizar galería

    saveGifts();

    createGiftCard(gift);

    applyGiftFilters();
    updateGiftStats();

    // Limpiar formulario

    giftForm.reset();
    giftForm.hidden = true;

    alert("¡Tu regalo se guardó correctamente! 🎁");

});
// ===== BUSCADOR Y FILTROS =====

function applyGiftFilters() {

    const search = document.getElementById("giftSearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const priorityFilter = document.getElementById("priorityFilter");
    const noResults = document.getElementById("noResults");

    const searchText = search.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value.toLowerCase();
    const selectedPriority = priorityFilter.value.toLowerCase();

    const cards = document.querySelectorAll(".gift-grid .gift-card");

    let visibleCards = 0;

    cards.forEach(card => {

        const name = card.querySelector("h3")?.textContent.toLowerCase().trim() || "";

        const category = card.querySelector(".gift-category")?.textContent.toLowerCase().trim() || "";

        const priorityText = card.querySelector(".priority")?.textContent.toLowerCase().trim() || "";

        const matchesSearch = name.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        const matchesPriority =
            selectedPriority === "all" ||
            priorityText.includes(selectedPriority + " prioridad");

        const matchesFavorite =
            !showOnlyFavorites ||
            favorites.includes(card.dataset.giftId);

        const show =
            matchesSearch &&
            matchesCategory &&
            matchesPriority &&
            matchesFavorite;

        card.style.display = show ? "" : "none";

        if (show) {
            visibleCards++;
        }
    });

    noResults.hidden = visibleCards > 0;
}

// Eventos del buscador

document.getElementById("giftSearch").addEventListener("input", applyGiftFilters);

document.getElementById("categoryFilter").addEventListener("change", applyGiftFilters);

document.getElementById("priorityFilter").addEventListener("change", applyGiftFilters);


// Mostrar solo favoritos

document.getElementById("favoritesFilter").addEventListener("click", function() {

    showOnlyFavorites = !showOnlyFavorites;

    this.classList.toggle("active", showOnlyFavorites);

    this.textContent = showOnlyFavorites
        ? "♥️ Mostrando favoritos"
        : "♡ Solo favoritos";

    applyGiftFilters();

});


// Limpiar filtros

document.getElementById("clearFilters").addEventListener("click", () => {

    document.getElementById("giftSearch").value = "";
    document.getElementById("categoryFilter").value = "all";
    document.getElementById("priorityFilter").value = "all";

    showOnlyFavorites = false;

    const favoriteButton = document.getElementById("favoritesFilter");

    favoriteButton.classList.remove("active");
    favoriteButton.textContent = "♡ Solo favoritos";

    applyGiftFilters();

});


// Aplicar filtros al iniciar

applyGiftFilters();
updateGiftStats();
// ===== ACTUALIZAR ESTADÍSTICAS =====

function updateGiftStats() {

    const totalGifts = gifts.length;

    const totalFavorites = favorites.filter(id => {
        return gifts.some(gift => gift.id === id) ||
               document.querySelector(`[data-gift-id = "${id}"]`);
    }).length;

    const totalPriority = gifts.filter(gift => {
        return gift.priority.toLowerCase() === "alta";
    }).length +
    [...document.querySelectorAll(".gift-card")].filter(card => {
        return card.dataset.giftId.startsWith("static-") &&
               card.querySelector(".priority")?.textContent.toLowerCase().includes("alta");
    }).length;

    document.getElementById("totalGifts").textContent =
        totalGifts + document.querySelectorAll(".gift-card[data-gift-id^='static-']").length;

    document.getElementById("totalFavorites").textContent = totalFavorites;
    document.getElementById("totalPriority").textContent = totalPriority;
}
