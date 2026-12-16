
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
    console.log("OPEN VIEWER CALLED");
    console.log("Card:", card);
    console.log("Card parent:", card.parentElement);

    viewerGrid = card.parentElement;

    let cards = Array.from(viewerGrid.querySelectorAll(".card"));
    viewerPosition = cards.indexOf(card);

    console.log("Cards found:", cards.length);
    console.log("Position:", viewerPosition);

    displayViewerCard();
    viewer.classList.add("active");
    document.body.classList.add("viewer-open");

    console.log("Viewer activated:", viewer.classList.contains("active"));
}

// ========================================
// DISPLAY CURRENT CARD
// ========================================

function displayViewerCard() {
    console.log("DISPLAY VIEWER CALLED");

    let cards = Array.from(viewerGrid.querySelectorAll(".card"));
    console.log("Cards:", cards.length);

    if (cards.length === 0) return;

    viewerPosition = (viewerPosition + cards.length) % cards.length;

    let cardNum = Number(cards[viewerPosition].dataset.index);
    console.log("Card number:", cardNum);

    let imageHTML = frontImage(cardNum);
    console.log("Image HTML:", imageHTML);

    viewerCard.innerHTML = imageHTML;
	const img = viewerCard.querySelector("img");

	img.onload = () => {
		console.log("VIEWER IMAGE LOADED:", img.src);
	};

	img.onerror = () => {
		console.error("VIEWER IMAGE FAILED:", img.src);
	};
	
    console.log("Viewer card contents:", viewerCard.innerHTML);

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
