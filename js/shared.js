// Shared by collection.html and deckbuilder.html
// Requires cardData.js to load first.

// ========================================
// GRID REFERENCES
// ========================================

const smasherGrid = document.getElementById("smasherGrid");
const assetGrid = document.getElementById("assetGrid");

// ========================================
// SEARCH AND SORT CONTROLS
// ========================================

// Automatically add controls above the card collection
const cardContainer = document.getElementById("cardContainer");

cardContainer.insertAdjacentHTML("beforebegin", `
    <div id="cardControls">

        <input
            type="text"
            id="cardSearch"
            placeholder="Search cards by name..."
        >

        <select id="cardSort">
            <option value="oldest">Oldest - Newest</option>
            <option value="newest">Newest - Oldest</option>
            <option value="nameAZ">Name A-Z</option>
            <option value="nameZA">Name Z-A</option>
            <option value="powerLow">Card Power Low-High</option>
            <option value="powerHigh">Card Power High-Low</option>
        </select>

    </div>
`);

const cardSearch = document.getElementById("cardSearch");
const cardSort = document.getElementById("cardSort");

// Apply search and sorting to both grids
function applyCardControls() {

    const search = cardSearch.value.toLowerCase().trim();
    const sort = cardSort.value;

    [smasherGrid, assetGrid].forEach(function (grid) {

        let cards = Array.from(grid.children);

        // Search by card name
        cards.forEach(function (card) {
            const i = Number(card.dataset.index);
            const name = cardData[i].name.toLowerCase();

            card.style.display = name.includes(search) ? "" : "none";
        });

        // Sort cards
        cards.sort(function (a, b) {

            const iA = Number(a.dataset.index);
            const iB = Number(b.dataset.index);

            const cardA = cardData[iA];
            const cardB = cardData[iB];

            switch (sort) {

                case "nameAZ":
                    return cardA.name.localeCompare(cardB.name)
                        || iA - iB;

                case "nameZA":
                    return cardB.name.localeCompare(cardA.name)
                        || iA - iB;

                case "powerLow":
                    return cardA.power - cardB.power
                        || iA - iB;

                case "powerHigh":
                    return cardB.power - cardA.power
                        || iA - iB;

                case "newest":
                    return iB - iA;

                case "oldest":
                default:
                    return iA - iB;
            }
        });

        // Rearrange existing card elements
        // This preserves their click events and data
        cards.forEach(function (card) {
            grid.appendChild(card);
        });

    });
}

// Listen for changes
cardSearch.addEventListener("input", applyCardControls);
cardSort.addEventListener("change", applyCardControls);

// ========================================
// COLLAPSIBLE SECTIONS
// ========================================

document.getElementById("smasherHeader").onclick = function () {
    smasherGrid.classList.toggle("hidden");
};

document.getElementById("assetHeader").onclick = function () {
    assetGrid.classList.toggle("hidden");
};

// ========================================
// CARD IMAGES
// ========================================

function frontImage(i) {
    let back = cardData[i].type === "smasher"
        ? "images/back.png"
        : "images/assetBack.png";

    return `
        <img
            src="${back}"
            alt="${cardData[i].name}"
            data-front="images/Card${i + 1}.png"
            onload="if(this.dataset.front){let img=new Image();img.onload=()=>{this.src=this.dataset.front;this.dataset.front='';};img.src=this.dataset.front;}"
        >
    `;
}

function backImage(i) {
    return cardData[i].type === "smasher"
        ? "<img src='images/back.png' alt='smasher'>"
        : "<img src='images/assetBack.png' alt='asset'>";
}

// ========================================
// BUILD COLLECTION
// ========================================

function buildCollection(onCardClick) {

    for (let i = 0; i < cardData.length; i++) {

        let card = document.createElement("div");

        card.className = "card";
        card.dataset.index = i;
        card.dataset.flipped = "false";
        card.innerHTML = frontImage(i);

        card.onclick = function () {
            onCardClick(card, i);
        };

        (cardData[i].type === "smasher"
            ? smasherGrid
            : assetGrid
        ).appendChild(card);
    }

    // Apply the default sorting
    applyCardControls();
}
