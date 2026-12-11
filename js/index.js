import {
    database,
    ref,
    onValue
} from "./firebase.js";

// Load published games
function loadPublishedGames() {
    const gamesRef = ref(database, "/games");

    onValue(
        gamesRef,
        (snapshot) => {
            const container = document.getElementById("games-container");
            const messageDiv = document.getElementById("message");
            
            container.replaceChildren();
            messageDiv.textContent = "";
            messageDiv.className = "";

            if (!snapshot.exists()) {
                messageDiv.textContent = "No games available.";
                messageDiv.className = "success";
                return;
            }

            const publishersMap = {};
            let gamesCount = 0;

            snapshot.forEach((gameSnapshot) => {
                const gameData = gameSnapshot.val();
                
                // Only display published games
                if (gameData.status === "published") {
                    gamesCount++;

                    // Create game card
                    const card = document.createElement("div");
                    card.className = "game-card";

                    // Image
                    const img = document.createElement("img");
                    if (gameData.imageUrl) {
                        img.src = gameData.imageUrl;
                        img.alt = gameData.name;
                    } else {
                        img.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect fill='%23ccc' width='300' height='300'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23999' font-size='20'%3ENo Image%3C/text%3E%3C/svg%3E";
                        img.alt = "No image available";
                    }
                    card.appendChild(img);

                    // Content
                    const content = document.createElement("div");
                    content.className = "game-card-content";

                    // Name
                    const name = document.createElement("h3");
                    name.textContent = gameData.name || "Untitled";
                    content.appendChild(name);

                    // Publisher
                    if (gameData.publisherId && publishersMap[gameData.publisherId]) {
                        const publisher = document.createElement("p");
                        publisher.innerHTML = "<strong>Publisher:</strong> " + publishersMap[gameData.publisherId];
                        content.appendChild(publisher);
                    }

                    // BGG Rating
                    if (gameData.bggRating !== undefined && gameData.bggRating !== null) {
                        const rating = document.createElement("p");
                        rating.innerHTML = "<strong>BGG Rating:</strong> " + gameData.bggRating + "/10";
                        content.appendChild(rating);
                    }

                    // Release Date
                    if (gameData.releaseDate) {
                        const date = document.createElement("p");
                        date.innerHTML = "<strong>Release Date:</strong> " + gameData.releaseDate;
                        content.appendChild(date);
                    }

                    // Mechanics
                    if (gameData.mechanics && Array.isArray(gameData.mechanics) && gameData.mechanics.length > 0) {
                        const mechanicsDiv = document.createElement("div");
                        mechanicsDiv.className = "game-mechanics";

                        gameData.mechanics.forEach((mechanic) => {
                            const tag = document.createElement("span");
                            tag.className = "mechanic-tag";
                            tag.textContent = mechanic;
                            mechanicsDiv.appendChild(tag);
                        });

                        content.appendChild(mechanicsDiv);
                    }

                    // Links
                    const links = document.createElement("div");
                    links.className = "game-card-links";

                    if (gameData.url) {
                        const gameLink = document.createElement("a");
                        gameLink.href = gameData.url;
                        gameLink.textContent = "Website";
                        gameLink.target = "_blank";
                        gameLink.rel = "noopener noreferrer";
                        links.appendChild(gameLink);
                    }

                    if (gameData.bggUrl) {
                        const bggLink = document.createElement("a");
                        bggLink.href = gameData.bggUrl;
                        bggLink.textContent = "BoardGameGeek";
                        bggLink.target = "_blank";
                        bggLink.rel = "noopener noreferrer";
                        links.appendChild(bggLink);
                    }

                    if (links.children.length > 0) {
                        content.appendChild(links);
                    }

                    card.appendChild(content);
                    container.appendChild(card);
                }
            });

            if (gamesCount === 0) {
                messageDiv.textContent = "No published games available.";
                messageDiv.className = "success";
            }
        },
        (error) => {
            const messageDiv = document.getElementById("message");
            messageDiv.textContent = "Error loading games: " + error.message;
            messageDiv.className = "error";
        }
    );
}

// Load publishers to map IDs to names
function loadPublishers() {
    const publishersRef = ref(database, "/publishers");

    onValue(
        publishersRef,
        (snapshot) => {
            if (snapshot.exists()) {
                snapshot.forEach((publisherSnapshot) => {
                    const publisherId = publisherSnapshot.key;
                    const publisherData = publisherSnapshot.val();
                    
                    // Store publisher name for reference in games
                    if (publisherData.name) {
                        // This will be used when displaying games
                        window.publishersMap = window.publishersMap || {};
                        window.publishersMap[publisherId] = publisherData.name;
                    }
                });
            }
        }
    );
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
    loadPublishers();
    loadPublishedGames();
});
