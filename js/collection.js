// Flip a card face up / face down (swaps the image halfway through the animation)
function setFlipped(card, i, flipped) {
	card.dataset.flipped = flipped;
	card.classList.toggle("flipped", flipped);
	setTimeout(function () {
		// Read the state at the moment the timeout fires so rapid clicks can't desync
		card.innerHTML = card.dataset.flipped === "true" ? backImage(i) : frontImage(i);
	}, 200);
}

buildCollection(function (card, i) {
	setFlipped(card, i, card.dataset.flipped !== "true");
});

document.getElementById("flipAll").onclick = function () {
	let cards = document.querySelectorAll(".cardGrid .card");
	for (let k = 0; k < cards.length; k++) {
		let card = cards[k];
		setFlipped(card, Number(card.dataset.index), card.dataset.flipped !== "true");
	}
};
