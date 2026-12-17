
// ========================================
// CARD VIEWER
// ========================================

let viewerGrid = null;
let viewerPosition = 0;

// Create the viewer
const viewer = document.createElement("div");
viewer.id = "cardViewer";
viewer.innerHTML = `
    <div class="viewer-content">
        <button class="viewer-close" aria-label="Close viewer">&times;</button>

        <button class="viewer-arrow viewer-prev" aria-label="Previous card">
            &#10094;
        </button>

        <div class="viewer-card" id="viewerCard"></div>

        <button class="viewer-arrow viewer-next" aria-label="Next card">
            &#10095;
        </button>

        <div class="viewer-counter" id="viewerCounter"></div>
    </div>
`;

document.body.appendChild(viewer);

const viewerCard = document.getElementById("viewerCard");
const viewerCounter = document.getElementById("viewerCounter");


// ========================================
// OPEN VIEWER
// ========================================

function openViewer(card, cardNum) {
    viewerGrid = card.parentElement;

    let cards = getDisplayedCards();
    viewerPosition = cards.indexOf(card);

    displayViewerCard();
    viewer.classList.add("active");
    document.body.classList.add("viewer-open");
}


// ========================================
// DISPLAY CURRENT CARD
// ========================================

// ========================================
// GET DISPLAYED CARDS
// ========================================

function getDisplayedCards() {
    return Array.from(viewerGrid.querySelectorAll(".card"))
        .filter(card => {
            return card.offsetParent !== null;
        });
}


// ========================================
// DISPLAY CURRENT CARD
// ========================================

function displayViewerCard() {
    let cards = getDisplayedCards();

    if (cards.length === 0) return;

    // Keep position within bounds
    viewerPosition = (viewerPosition + cards.length) % cards.length;

    let cardNum = Number(cards[viewerPosition].dataset.index);

    // Always display the front of the card
    viewerCard.innerHTML = frontImage(cardNum);

    viewerCounter.textContent =
        (viewerPosition + 1) + " / " + cards.length;
}


// ========================================
// NAVIGATION
// ========================================

function nextCard() {
    viewerPosition++;
    displayViewerCard();
}

function previousCard() {
    viewerPosition--;
    displayViewerCard();
}

document.querySelector(".viewer-next").onclick = nextCard;
document.querySelector(".viewer-prev").onclick = previousCard;


// ========================================
// CLOSE VIEWER
// ========================================

function closeViewer() {
    viewer.classList.remove("active");
    document.body.classList.remove("viewer-open");
}

document.querySelector(".viewer-close").onclick = closeViewer;

// Click outside the card to close
viewer.onclick = function (e) {
    if (e.target === viewer) {
        closeViewer();
    }
};


// ========================================
// KEYBOARD CONTROLS
// ========================================

document.addEventListener("keydown", function (e) {
    if (!viewer.classList.contains("active")) return;

    if (e.key === "ArrowRight") {
        nextCard();
    }

    if (e.key === "ArrowLeft") {
        previousCard();
    }

    if (e.key === "Escape") {
        closeViewer();
    }
});


// ========================================
// BUILD COLLECTION
// ========================================

buildCollection(function (card, i) {
    openViewer(card, i);
});
