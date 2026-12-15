const MAX_COPIES = 3;
const MAX_DECK_SIZE = 40;
const CP_LIMIT = 20;
const STORAGE_KEY = "challenge9Deck";

let deck = []; // array of card numbers (indexes into cardData)

const deckContainer = document.getElementById("deckContainer");
const cardCount = document.getElementById("cardCount");
const smasherCount = document.getElementById("smasherCount");
const assetCount = document.getElementById("assetCount");

// Cards are always built face up on this page, so entering the
// deck builder always shows every card face up.
buildCollection(function (card, i) {
	let result = addCardToDeck(i);
	if (result === "copies") {
		alert("You can only have " + MAX_COPIES + " copies of " + cardData[i].name + " in your deck!");
	} else if (result === "full") {
		alert("You have too many cards in your deck!");
	}
});

// Returns "ok", "copies" or "full"
function addCardToDeck(cardNum) {
	let count = deck.filter(n => n === cardNum).length;
	if (count >= MAX_COPIES) return "copies";
	if (deck.length >= MAX_DECK_SIZE) return "full";
	deck.push(cardNum);
	renderDeck();
	return "ok";
}

// Redraws the whole deck from the deck array so the screen and data can't drift apart

function renderDeck() {
    // Sort the actual deck array
    deck.sort(function (a, b) {
        let cardA = cardData[a];
        let cardB = cardData[b];

        // Smashers before Assets
        if (cardA.type !== cardB.type) {
            return cardA.type === "smasher" ? -1 : 1;
        }

        // Highest card power first
        if (cardA.power !== cardB.power) {
            return cardB.power - cardA.power;
        }

        // Original cardData order
        return a - b;
    });

    deckContainer.innerHTML = "";

    deck.forEach(function (cardNum, position) {
        let el = document.createElement("div");
        el.classList.add("card", "deckCard");
        el.innerHTML = frontImage(cardNum);

        el.onclick = function () {
            deck.splice(position, 1);
            renderDeck();
        };

        deckContainer.appendChild(el);
    });

    updateCardCount();
    saveToBrowser();
}


function updateCardCount() {
	let smasherPower = 0;
	let assetPower = 0;
	for (let i = 0; i < deck.length; i++) {
		let card = cardData[deck[i]];
		if (card.type === "smasher") smasherPower += card.power;
		else assetPower += card.power;
	}
	cardCount.innerHTML = "<h3>Cards: " + deck.length + "</h3>";
	smasherCount.innerHTML = "<h3>Smasher CP: " + smasherPower + "</h3>";
	assetCount.innerHTML = "<h3>Asset CP: " + assetPower + "</h3>";
	// Set colours after the loop so they always reset correctly (even for an empty deck)
	smasherCount.style.color = smasherPower > CP_LIMIT ? "red" : "black";
	assetCount.style.color = assetPower > CP_LIMIT ? "red" : "black";
}

// Remember the deck between page visits
function saveToBrowser() {
	try { localStorage.setItem(STORAGE_KEY, JSON.stringify(deck)); } catch (e) {}
}
function loadFromBrowser() {
	try {
		let saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
		if (Array.isArray(saved)) {
			deck = saved.filter(n => Number.isInteger(n) && cardData[n]).slice(0, MAX_DECK_SIZE);
		}
	} catch (e) {}
}

// ---------- Save (readable format, copied to clipboard) ----------
document.getElementById("saveButton").onclick = function () {
	if (deck.length === 0) {
		alert("Your deck is empty!");
		return;
	}
	let smashers = [], assets = [], smasherPower = 0, assetPower = 0;
	for (let i = 0; i < deck.length; i++) {
		let card = cardData[deck[i]];
		if (card.type === "smasher") {
			smashers.push(card.name);
			smasherPower += card.power;
		} else {
			assets.push(card.name);
			assetPower += card.power;
		}
	}

	let code = "Smashers: " + smashers.length + ",\n";
	code += "Card Power: " + smasherPower + ",\n";
	smashers.forEach(name => code += name + ",\n");
	code += "\nAssets: " + assets.length + ",\n";
	code += "Card Power: " + assetPower + ",\n";
	assets.forEach(name => code += name + ",\n");

	navigator.clipboard.writeText(code).then(function () {
		alert("Deck code copied to clipboard!");
	}).catch(function (err) {
		alert("Failed to copy: " + err);
	});
};

// ---------- Load (from clipboard) ----------
document.getElementById("loadButton").onclick = function () {
	navigator.clipboard.readText().then(function (text) {
		let newDeck = [];
		let notFound = 0, rejected = 0;

		text.split("\n").forEach(function (rawLine) {
			let line = rawLine.trim();
			if (line.length === 0) return;
			if (/^(Smashers|Assets|Card Power):/i.test(line)) return;

			let name = line.replace(/,\s*$/, "").trim().toLowerCase();
			let cardNum = cardData.findIndex(c => c.name.toLowerCase() === name);
			if (cardNum === -1) {
				console.warn("Card not found:", line);
				notFound++;
				return;
			}
			// Apply the same rules as adding cards by hand
			let copies = newDeck.filter(n => n === cardNum).length;
			if (copies >= MAX_COPIES || newDeck.length >= MAX_DECK_SIZE) {
				rejected++;
				return;
			}
			newDeck.push(cardNum);
		});

		// Don't wipe the current deck if the clipboard held nothing usable
		if (newDeck.length === 0) {
			alert("No valid cards found on the clipboard. Your deck was not changed.");
			return;
		}

		deck = newDeck;
		renderDeck();

		let msg = "Deck loaded! (" + deck.length + " cards)";
		if (notFound) msg += "\n" + notFound + " card name(s) not recognised.";
		if (rejected) msg += "\n" + rejected + " card(s) skipped (copy/size limits).";
		alert(msg);
	}).catch(function (err) {
		alert("Failed to read clipboard: " + err);
	});
};

loadFromBrowser();
renderDeck();
