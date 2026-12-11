import {
    auth,
    onAuthStateChanged,
    signOut
} from "./firebase.js";

import { loadLogin } from "./login.js";
import { loadDashboard, cleanupDashboard } from "./dashboard.js";
import { loadPublishers, cleanupPublishers } from "./publishers.js";
import { loadGames, cleanupGames } from "./games.js";

let currentView = null;
let currentCleanup = null;

// Load view HTML and initialize
async function loadView(view) {
    try {
        const response = await fetch("views/" + view + ".html");
        
        if (!response.ok) {
            throw new Error("Failed to load view");
        }

        const html = await response.text();
        const container = document.getElementById("content");
        
        container.innerHTML = html;

        // Clean up previous view listeners
        if (currentCleanup) {
            currentCleanup();
        }

        // Initialize view-specific JavaScript
        switch (view) {
            case "login":
                currentCleanup = null;
                loadLogin();
                break;
            case "dashboard":
                currentCleanup = cleanupDashboard;
                loadDashboard();
                break;
            case "publishers":
                currentCleanup = cleanupPublishers;
                loadPublishers();
                break;
            case "games":
                currentCleanup = cleanupGames;
                loadGames();
                break;
        }

        currentView = view;

    } catch (error) {
        const container = document.getElementById("content");
        container.innerHTML = "<p>Error loading view: " + error.message + "</p>";
    }
}

// Handle navigation buttons
function setupNavigation() {
    const dashboardBtn = document.getElementById("dashboard");
    const publishersBtn = document.getElementById("publishers");
    const gamesBtn = document.getElementById("games");
    const logoutBtn = document.getElementById("logout");

    if (dashboardBtn) {
        dashboardBtn.addEventListener("click", () => {
            loadView("dashboard");
        });
    }

    if (publishersBtn) {
        publishersBtn.addEventListener("click", () => {
            loadView("publishers");
        });
    }

    if (gamesBtn) {
        gamesBtn.addEventListener("click", () => {
            loadView("games");
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener("click", async () => {
            try {
                await signOut(auth);
            } catch (error) {
                console.error("Logout error:", error);
            }
        });
    }
}

// Monitor authentication state
onAuthStateChanged(auth, (user) => {
    const navigation = document.getElementById("navigation");

    if (user) {
        // User is logged in
        navigation.hidden = false;
        
        if (currentView !== "dashboard" && currentView !== "publishers" && currentView !== "games") {
            loadView("dashboard");
        }
    } else {
        // User is not logged in
        navigation.hidden = true;
        loadView("login");
    }
});

// Initialize navigation
setupNavigation();
