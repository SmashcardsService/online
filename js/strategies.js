
const deckGrid = document.getElementById("deckGrid");

function renderStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;

    return `
        ${'<span class="full-star">★</span>'.repeat(fullStars)}
        ${halfStar ? '<span class="half-star">★</span>' : ''}
    `;
}

function makeDecklist(deck) {
    return `Smashers: ${deck.smashers.length},
Card Power: ${deck.smasherPower},
${deck.smashers.join(",\n")},

Assets: ${deck.assets.length},
Card Power: ${deck.assetPower},
${deck.assets.join(",\n")},`;
}
function getCardNumber(cardName) {
    const index = cardData.findIndex(card => card.name === cardName);

    if (index === -1) {
        console.error("Showcase card not found:", cardName);
        return "";
    }

    return index + 1;
}

function renderDeck(deck) {
    const decklist = makeDecklist(deck);

    return `
        <article class="deck-card">
    <div class="deck-showcase">
       <img src="images/Card${getCardNumber(deck.showcase)}.png" alt="${deck.title} showcase card">
    </div>

    <details class="deck-details">

                <summary>
                    <div class="deck-header">
                        <h2>${deck.title}</h2>
                        <p>By ${deck.author}</p>
                        <p class="deck-description">${deck.description}</p>

                        <div class="deck-ratings">
							<div class="deck-rating">
								<span>Difficulty</span>
								<span class="rating-stars">${renderStars(deck.difficulty)}</span>
							</div>

							<div class="deck-rating">
								<span>Potential</span>
								<span class="rating-stars">${renderStars(deck.potential)}</span>
							</div>
						</div>
                    </div>
                </summary>

                <div class="deck-content">
                    <div class="deck-list-columns">
                        <div>
                            <h3>Smashers (${deck.smashers.length})</h3>
                            <ul>
                                ${deck.smashers.map(card => `<li>${card}</li>`).join("")}
                            </ul>
                        </div>

                        <div>
                            <h3>Assets (${deck.assets.length})</h3>
                            <ul>
                                ${deck.assets.map(card => `<li>${card}</li>`).join("")}
                            </ul>
                        </div>
                    </div>

                    <h3>Strategy</h3>
                    <p>${deck.strategy}</p>

                    <pre class="deck-copy-text">${decklist}</pre>

                    <button class="copy-deck" onclick="copyDeck(this)">
                        COPY DECKLIST
                    </button>
                </div>

            </details>
        </article>
    `;
}

deckGrid.innerHTML = decks.map(renderDeck).join("");

function copyDeck(button) {
    const deck = button.closest(".deck-content");
    const text = deck.querySelector(".deck-copy-text").textContent;

    navigator.clipboard.writeText(text).then(() => {
        button.textContent = "COPIED!";
        setTimeout(() => {
            button.textContent = "COPY DECKLIST";
        }, 2000);
    }).catch(() => {
        button.textContent = "COPY FAILED";
        setTimeout(() => {
            button.textContent = "COPY DECKLIST";
        }, 2000);
    });
}
