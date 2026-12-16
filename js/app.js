// ==========================================
// DEAR SANTA - CHRISTMAS WISHLIST 2026
// PANEL DE ADMINISTRACION
// ==========================================


// ===== ELEMENTOS =====

const openGiftForm = document.getElementById("openGiftForm");
const closeGiftForm = document.getElementById("closeGiftForm");
const giftForm = document.getElementById("giftForm");
const giftGrid = document.querySelector(".gift-grid");

const giftName = document.getElementById("giftName");
const giftCategory = document.getElementById("giftCategory");
const giftDescription = document.getElementById("giftDescription");
const giftPrice = document.getElementById("giftPrice");
const giftPriority = document.getElementById("giftPriority");
const giftImage = document.getElementById("giftImage");


// ===== MODO DE ADMINISTRACION =====

// Agrega ?admin=true al enlace para mostrar el panel.
// Esto solo oculta controles en la interfaz;
// NO es un sistema de autenticacion seguro.

const isAdmin =
    new URLSearchParams(window.location.search).get("admin") === "true";


// ===== REGALOS PUBLICADOS =====
cconst publicGifts = [
    {
        "id": "gift-1797298879713",
        "name": "Álbum de fotos",
        "category": "Otros",
        "description": "Me gustaría un álbum ya que el anterior se rompió por completo y las fotos están tiradas.",
        "price": "50.00",
        "priority": "Baja",
        "image": "https://img.kwcdn.com/product/fancy/2500c9f0-f81e-4639-b21e-9acc681c1659.jpg?imageView2/2/w/1300/q/90/format/avif"
    },
    {
        "id": "gift-1797299631098",
        "name": "Mascarillas faciales",
        "category": "Belleza",
        "description": "Quiero para mi skin care. Cada una está 5.00 creo.",
        "price": "5.00",
        "priority": "Alta",
        "image": "https://i.pinimg.com/1200x/fb/95/70/fb9570a0eefba5ca3552d92a7db2fa82.jpg"
    },
    {
        "id": "gift-1797309298685",
        "name": "Zapatos sttiletos",
        "category": "Ropa",
        "description": "Zapatitos de vestir tiiii",
        "price": "50.00",
        "priority": "Media",
        "image": "https://jowarcalzados.com/cdn/shop/files/DSC5553_1100x.jpg?v=1780024163"
    },
    {
        "id": "gift-1797309852138",
        "name": "Pijama",
        "category": "Ropa",
        "description": "Muy graciosa jijiji",
        "price": "60.00",
        "priority": "Media",
        "image": "https://i.pinimg.com/736x/a6/4f/13/a64f137fa626745cf65f92d8999db7db.jpg"
    },
    {
        "id": "gift-1797381649296",
        "name": "Cartera",
        "category": "Accesorios",
        "description": "Carterita para la clase",
        "price": "45.00",
        "priority": "Media",
        "image": "https://i.pinimg.com/236x/a5/8c/ff/a58cffbf39931cc4ba9566517575439b.jpg"
    },
    {
        "id": "gift-1797392952059",
        "name": "Perfume Vibranza",
        "category": "Belleza",
        "description": "Perfumitos",
        "price": "50.00",
        "priority": "Media",
        "image": "https://i.pinimg.com/736x/17/b7/9f/17b79f8a748b58d2f06a8dc81026d317.jpg"
    },
    {
        "id": "gift-1797393091163",
        "name": "Pijama fresh",
        "category": "Ropa",
        "description": "Para el veranito",
        "price": "45.00",
        "priority": "Media",
        "image": "https://i.pinimg.com/736x/77/76/33/777633daf5b6d3613180d0907b67367e.jpg"
    },
    {
        "id": "gift-1797393352924",
        "name": "Squishys",
        "category": "Sorpresas",
        "description": "Desestresarme jiji",
        "price": "10.00",
        "priority": "Media",
        "image": "https://i.pinimg.com/736x/e6/f0/0d/e6f00d732b2026295f790a7027887a11.jpg"
    },
    {
        "id": "gift-1797393502416",
        "name": "Maquillaje",
        "category": "Belleza",
        "description": "Cutee",
        "price": "25.00",
        "priority": "Media",
        "image": "https://i.pinimg.com/736x/93/8c/4c/938c4ceab6dd11a608ed15588cc1d758.jpg"
    },
    {
        "id": "gift-1797393745849",
        "name": "Gorrita de sol",
        "category": "Ropa",
        "description": "Para el solcito",
        "price": "20.00",
        "priority": "Media",
        "image": "https://i.pinimg.com/736x/2b/72/14/2b7214cab0acf2c40a76781b3bb80368.jpg"
    },
    {
        "id": "gift-1797393954173",
        "name": "Joyitas",
        "category": "Accesorios",
        "description": "collares, aretes, pulseras siii",
        "price": "25.00",
        "priority": "Media",
        "image": "https://i.pinimg.com/736x/17/bc/5c/17bc5c2652efd9c37c1e6fe1e2356759.jpg"
    },
    {
        "id": "gift-1797394123307",
        "name": "Pantuflas",
        "category": "Otros",
        "description": "Lindas",
        "price": "35.00",
        "priority": "Media",
        "image": "https://i.pinimg.com/1200x/a0/4f/59/a04f5965ca7108005306642c63381104.jpg"
    }
];


// ===== CARGAR REGALOS =====

function readSavedGifts() {
    try {
        const saved = JSON.parse(
            localStorage.getItem("dearSantaGifts") || "null"
        );

        return Array.isArray(saved) ? saved : null;
    } catch {
        return null;
    }
}

let gifts;

if (isAdmin) {
    const savedGifts = readSavedGifts();
    gifts = savedGifts !== null
        ? savedGifts
        : [...publicGifts];
} else {
    // Los visitantes siempre ven la lista publicada.
    gifts = [...publicGifts];
}

let favorites = [];

try {
    const savedFavorites = JSON.parse(
        localStorage.getItem("dearSantaFavorites") || "[]"
    );

    favorites = Array.isArray(savedFavorites)
        ? savedFavorites
        : [];
} catch {
    favorites = [];
}

let editingGiftId = null;
let showOnlyFavorites = false;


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


// ===== CONTROLES DE ADMINISTRACION =====

if (!isAdmin) {
    openGiftForm.hidden = true;
    giftForm.hidden = true;
} 
else {
    openGiftForm.hidden = false;
    giftForm.hidden = true;

    const publishButton = document.createElement("button");

    publishButton.type = "button";
    publishButton.id = "exportGifts";
    publishButton.className = "hero-button";
    publishButton.textContent = "Copiar lista para publicar";

    openGiftForm.insertAdjacentElement(
        "afterend",
        publishButton
    );

    publishButton.addEventListener("click", exportGifts);
}


// ===== ABRIR FORMULARIO =====

openGiftForm.addEventListener("click", () => {
    if (!isAdmin) return;

    editingGiftId = null;
    giftForm.reset();

    const submitButton = giftForm.querySelector(
        'button[type="submit"]'
    );

    if (submitButton) {
        submitButton.textContent = "Guardar regalo";
    }

    giftForm.hidden = false;

    giftForm.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});


// ===== CERRAR FORMULARIO =====

closeGiftForm.addEventListener("click", () => {
    giftForm.hidden = true;
    giftForm.reset();
    editingGiftId = null;

    const submitButton = giftForm.querySelector(
        'button[type="submit"]'
    );

    if (submitButton) {
        submitButton.textContent = "Guardar regalo";
    }
});


// ===== FAVORITOS =====

function activateFavorite(button, id) {
    function updateButton() {
        const active = favorites.includes(id);

        button.classList.toggle("active", active);
        button.textContent = active ? "♥️" : "♡";
    }

    updateButton();

    button.addEventListener("click", () => {
        if (favorites.includes(id)) {
            favorites = favorites.filter(item => item !== id);
        } else {
            favorites.push(id);
        }

        saveFavorites();
        updateButton();
        applyGiftFilters();
        updateGiftStats();
    });
}


// ===== CREAR TARJETA =====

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
    const favoriteButton = document.createElement("button");
    favoriteButton.type = "button";
    favoriteButton.className = "favorite-button";
    favoriteButton.setAttribute("aria-label", "Marcar como favorito");

    image.append(decoration, category, emoji, favoriteButton);

    activateFavorite(favoriteButton, gift.id);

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

    info.append(number, name, description, bottom);

    // Controles solo para administradora
    if (isAdmin) {
        const actions = document.createElement("div");
        actions.className = "gift-admin-actions";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "edit-gift-button";
        editButton.textContent = "Editar";

        editButton.addEventListener("click", () => {
            editGift(gift.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-gift-button";
        deleteButton.textContent = "Eliminar";

        deleteButton.addEventListener("click", () => {
            deleteGift(gift.id);
        });

        actions.append(editButton, deleteButton);
        info.appendChild(actions);
    }

    card.append(image, info);

    giftGrid.appendChild(card);

    return card;
}


// ===== MOSTRAR REGALOS =====

function renderGifts() {
    giftGrid.innerHTML = "";

    gifts.forEach(gift => {
        createGiftCard(gift);
    });

    applyGiftFilters();
    updateGiftStats();
}


// ===== AGREGAR O EDITAR =====

giftForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!isAdmin) return;

    const gift = {
        id: editingGiftId || "gift-" + Date.now(),
        name: giftName.value.trim(),
        category: giftCategory.value,
        description: giftDescription.value.trim(),
        price: giftPrice.value.trim(),
        priority: giftPriority.value,
        image: giftImage.value.trim()
    };

    if (!gift.name || !gift.category) {
        alert("Completa el nombre y la categoría del regalo.");
        return;
    }

    if (editingGiftId) {
        const index = gifts.findIndex(
            item => item.id === editingGiftId
        );

        if (index !== -1) {
            gifts[index] = gift;
        }
    } else {
        gifts.push(gift);
    }

    saveGifts();

    editingGiftId = null;
    giftForm.reset();
    giftForm.hidden = true;

    const submitButton = giftForm.querySelector(
        'button[type="submit"]'
    );

    if (submitButton) {
        submitButton.textContent = "Guardar regalo";
    }

    renderGifts();

    alert("¡Tu regalo se guardó correctamente! 🎁");
});


// ===== EDITAR REGALO =====

function editGift(id) {
    if (!isAdmin) return;

    const gift = gifts.find(item => item.id === id);

    if (!gift) return;

    editingGiftId = id;

    giftName.value = gift.name;
    giftCategory.value = gift.category;
    giftDescription.value = gift.description || "";
    giftPrice.value = gift.price || "";
    giftPriority.value = gift.priority;
    giftImage.value = gift.image || "";

    const submitButton = giftForm.querySelector(
        'button[type="submit"]'
    );

    if (submitButton) {
        submitButton.textContent = "Guardar cambios";
    }

    giftForm.hidden = false;

    giftForm.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// ===== ELIMINAR REGALO =====

function deleteGift(id) {
    if (!isAdmin) return;

    const gift = gifts.find(item => item.id === id);

    if (!gift) return;

    const confirmDelete = confirm(
        "°¿Seguro que quieres eliminar \"" + gift.name + "\"?"
    );

    if (!confirmDelete) return;

    gifts = gifts.filter(item => item.id !== id);
    favorites = favorites.filter(item => item !== id);

    saveGifts();
    saveFavorites();

    renderGifts();

    alert("El regalo se eliminó correctamente. 🗑️");
}


// ===== EXPORTAR LISTA PARA GITHUB =====

async function exportGifts() {
    if (!isAdmin) return;

    const code =
        "const publicGifts = " +
        JSON.stringify(gifts, null, 4) +
        ";";

    try {
        await navigator.clipboard.writeText(code);

        alert(
            "¡Lista copiada! 🎁\n\n" +
            "Cuando termines de editar, reemplaza la declaración " +
            "publicGifts de app.js por este código y publica los cambios en GitHub."
        );
    } catch {
        const textarea = document.createElement("textarea");

        textarea.value = code;
        document.body.appendChild(textarea);

        textarea.select();
        document.execCommand("copy");

        textarea.remove();

        alert(
            "Lista copiada. Pega el código en un lugar seguro para publicarlo después."
        );
    }
}


// ===== BUSCADOR Y FILTROS =====

function applyGiftFilters() {
    const search = document.getElementById("giftSearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const priorityFilter = document.getElementById("priorityFilter");
    const noResults = document.getElementById("noResults");

    const searchText = search.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value.toLowerCase();
    const selectedPriority = priorityFilter.value.toLowerCase();

    const cards = document.querySelectorAll(
        ".gift-grid .gift-card"
    );

    let visibleCards = 0;

    cards.forEach(card => {
        const name =
            card.querySelector("h3")?.textContent.toLowerCase() || "";

        const category =
            card.querySelector(".gift-category")?.textContent.toLowerCase() || "";

        const priorityText =
            card.querySelector(".priority")?.textContent.toLowerCase() || "";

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

        if (show) visibleCards++;
    });

    noResults.hidden = visibleCards > 0;
}


// ===== EVENTOS DE FILTROS =====

document.getElementById("giftSearch").addEventListener(
    "input",
    applyGiftFilters
);

document.getElementById("categoryFilter").addEventListener(
    "change",
    applyGiftFilters
);

document.getElementById("priorityFilter").addEventListener(
    "change",
    applyGiftFilters
);


// ===== FILTRO DE FAVORITOS =====

document.getElementById("favoritesFilter").addEventListener(
    "click",
    function () {
        showOnlyFavorites = !showOnlyFavorites;

        this.classList.toggle("active", showOnlyFavorites);

        this.textContent = showOnlyFavorites
            ? "♥️ Mostrando favoritos"
            : "♡ Solo favoritos";

        applyGiftFilters();
    }
);


// ===== LIMPIAR FILTROS =====

document.getElementById("clearFilters").addEventListener(
    "click",
    () => {
        document.getElementById("giftSearch").value = "";
        document.getElementById("categoryFilter").value = "all";
        document.getElementById("priorityFilter").value = "all";

        showOnlyFavorites = false;

        const favoriteButton =
            document.getElementById("favoritesFilter");

        favoriteButton.classList.remove("active");
        favoriteButton.textContent = "♡ Solo favoritos";

        applyGiftFilters();
    }
);


// ===== ESTADISTICAS =====

function updateGiftStats() {
    document.getElementById("totalGifts").textContent =
        gifts.length;

    document.getElementById("totalFavorites").textContent =
        favorites.filter(id =>
            gifts.some(gift => gift.id === id)
        ).length;

    document.getElementById("totalPriority").textContent =
        gifts.filter(gift =>
            gift.priority.toLowerCase() === "alta"
        ).length;
}


// ===== INICIAR PAGINA =====

renderGifts();
