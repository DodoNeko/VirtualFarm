const CATEGORIES = ["seed", "crystal"];
let currentCategoryIndex = 0;
let selectedItem = null;

let currentUserData = {
    money: 0,
    lvl: 1,
    ownedItems: {}
};

document.addEventListener("DOMContentLoaded", async () => {
    setupCategoryButtons();
    setupBuyButton();
    await loadUserShopData();
    renderShopTable();
});

async function loadUserShopData() {
    const token = localStorage.getItem("token");

    try {
        const response = await fetch("/api/shop/data", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error(`Błąd HTTP: ${response.status}`);
        }

        const data = await response.json();

        currentUserData.money = data.money ?? 0;
        currentUserData.lvl = data.lvl ?? 1;

        currentUserData.ownedItems = {};
        if (Array.isArray(data.items)) {
            data.items.forEach(item => {
                currentUserData.ownedItems[item.ItemNumber] = item.Quantity;
            });
        }

        updateUserHeaderUI();
    } catch (error) {
        console.error("Nie udało się pobrać danych użytkownika:", error);
    }
}

function updateUserHeaderUI() {
    document.getElementById("userGold").textContent = currentUserData.money.toLocaleString("pl-PL");
    document.getElementById("userLvl").textContent = currentUserData.lvl;
}

function setupCategoryButtons() {
    const prevBtn = document.getElementById("prevCategoryBtn");
    const nextBtn = document.getElementById("nextCategoryBtn");

    prevBtn.addEventListener("click", () => {
        currentCategoryIndex = (currentCategoryIndex - 1 + CATEGORIES.length) % CATEGORIES.length;
        renderShopTable();
    });

    nextBtn.addEventListener("click", () => {
        currentCategoryIndex = (currentCategoryIndex + 1) % CATEGORIES.length;
        renderShopTable();
    });
}

function renderShopTable() {
    const activeCategory = CATEGORIES[currentCategoryIndex];
    const tbody = document.getElementById("shopTableBody");
    const categoryTitle = document.getElementById("categoryTitle");

    categoryTitle.textContent = activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1) + "s";

    const allItems = Array.isArray(_ITEMS) ? _ITEMS : Object.values(_ITEMS);
    const categoryItems = allItems.filter(item => item.type === activeCategory);

    // Podział na dostępne (lvl <= gracza) i zablokowane (lvl > gracza)
    const availableItems = categoryItems
        .filter(item => item.level <= currentUserData.lvl)
        .sort((a, b) => a.level - b.level);

    const lockedItems = categoryItems
        .filter(item => item.level > currentUserData.lvl)
        .sort((a, b) => a.level - b.level);

    // Dostępne na górze, wyszarzone na dole
    const sortedItems = [...availableItems, ...lockedItems];

    tbody.innerHTML = "";

    sortedItems.forEach((item, index) => {
        const isLocked = item.level > currentUserData.lvl;
        const tr = document.createElement("tr");

        if (isLocked) {
            tr.classList.add("locked-row");
        }

        tr.innerHTML = `
            <td>${item.level}</td>
            <td>${item.name}</td>
            <td>${item.price} G</td>
        `;

        tr.addEventListener("click", () => {
            selectItem(item, tr);
        });

        tbody.appendChild(tr);

    });
}

function selectItem(item, rowElement) {
    selectedItem = item;

    // Usunięcie podświetlenia z poprzedniego wiersza i dodanie do klikniętego
    document.querySelectorAll("#shopTableBody tr").forEach(row => {
        row.classList.remove("selected-row");
    });
    if (rowElement) {
        rowElement.classList.add("selected-row");
    }

    // Aktualizacja prawego panelu (plantBox)
    const titleEl = document.getElementById("itemTitle");
    const descEl = document.getElementById("itemDescription");
    const imgEl = document.getElementById("itemImage");
    const ownedEl = document.getElementById("itemOwned");
    const buyBtn = document.getElementById("buyItemBtn");

    titleEl.textContent = item.name;
    descEl.textContent = item.description || "No description available.";
    
    // Jeśli w _ITEMS jest pole image / img / icon
    if (item.image) {
        imgEl.src = item.image;
        imgEl.style.display = "block";
    } else {
        imgEl.style.display = "none";
    }

    const ownedCount = currentUserData.ownedItems[item.id] ?? 0;
    ownedEl.textContent = ownedCount;

    // Blokada przycisku zakupu, jeśli za niski lvl lub brak złota
    const isLocked = item.level > currentUserData.lvl;
    const canAfford = currentUserData.money >= item.price;

    if (isLocked) {
        buyBtn.disabled = true;
        buyBtn.innerHTML = `Requires lvl ${item.level}`;
    } else if (!canAfford) {
        buyBtn.disabled = true;
        buyBtn.innerHTML = `Buy for <span id="itemPrice">${item.price}</span> G`;
    } else {
        buyBtn.disabled = false;
        buyBtn.innerHTML = `Buy for <span id="itemPrice">${item.price}</span> G`;
    }
}


function setupBuyButton() {
    const buyBtn = document.getElementById("buyItemBtn");
    buyBtn.addEventListener("click", async () => {
        if (!selectedItem) return;
        await handleBuyItem(selectedItem);
    });
}

async function handleBuyItem(item) {
    const token = localStorage.getItem("token");
    const buyBtn = document.getElementById("buyItemBtn");
    buyBtn.disabled = true;

    try {
        const response = await fetch("/api/shop/buy", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                itemNumber: item.id,
                price: item.price,
                level: item.level
            })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Nie udało się kupić przedmiotu");
            return;
        }
        currentUserData.money = data.money;
        currentUserData.ownedItems[data.item.ItemNumber] = data.item.Quantity;
        updateUserHeaderUI();
        const activeRow = document.querySelector("#shopTableBody tr.selected-row");
        selectItem(item, activeRow);

    } catch (error) {
        console.error("Błąd sieci przy zakupie:", error);
    }
}