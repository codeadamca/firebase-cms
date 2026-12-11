import {
    database,
    ref,
    get,
    onValue
} from "./firebase.js";

let dashboardListener = null;

export async function loadDashboard() {
    const totalPublishersEl = document.getElementById("total-publishers");
    const publishedPublishersEl = document.getElementById("published-publishers");
    const totalGamesEl = document.getElementById("total-games");
    const publishedGamesEl = document.getElementById("published-games");
    const messageDiv = document.getElementById("dashboard-message");

    messageDiv.textContent = "";
    messageDiv.className = "";

    try {
        // Get publishers
        const publishersRef = ref(database, "/publishers");
        const publishersSnapshot = await get(publishersRef);

        let totalPublishers = 0;
        let publishedPublishers = 0;

        if (publishersSnapshot.exists()) {
            publishersSnapshot.forEach((child) => {
                totalPublishers++;
                const data = child.val();
                if (data.status === "published") {
                    publishedPublishers++;
                }
            });
        }

        // Get games
        const gamesRef = ref(database, "/games");
        const gamesSnapshot = await get(gamesRef);

        let totalGames = 0;
        let publishedGames = 0;

        if (gamesSnapshot.exists()) {
            gamesSnapshot.forEach((child) => {
                totalGames++;
                const data = child.val();
                if (data.status === "published") {
                    publishedGames++;
                }
            });
        }

        // Update display
        totalPublishersEl.textContent = totalPublishers;
        publishedPublishersEl.textContent = publishedPublishers;
        totalGamesEl.textContent = totalGames;
        publishedGamesEl.textContent = publishedGames;

    } catch (error) {
        messageDiv.textContent = "Error loading dashboard: " + error.message;
        messageDiv.className = "error";
    }
}

export function cleanupDashboard() {
    // No persistent listeners in dashboard
}
