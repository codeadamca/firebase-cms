import {
    database,
    ref,
    child,
    get,
    push,
    set,
    update,
    remove,
    onValue,
    serverTimestamp,
    storage,
    storageRef,
    uploadBytes,
    deleteObject,
    getDownloadURL
} from "./firebase.js";

let gamesListener = null;
let publishersCache = {};

// Generate kebab-case slug from name
function generateSlug(name) {
    return name
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/[\s_]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

// Check if slug is unique
async function isSlugUnique(slug, excludeId = null) {
    try {
        const gamesRef = ref(database, "/games");
        const snapshot = await get(gamesRef);

        if (!snapshot.exists()) return true;

        let isUnique = true;

        snapshot.forEach((child) => {
            if (excludeId && child.key === excludeId) return;

            const data = child.val();
            if (data.slug === slug) {
                isUnique = false;
            }
        });

        return isUnique;

    } catch (error) {
        console.error("Error checking slug uniqueness:", error);
        return false;
    }
}

// Load publishers for dropdown
async function loadPublishersForDropdown() {
    try {
        const snapshot = await get(ref(database, "/publishers"));

        publishersCache = {};

        if (snapshot.exists()) {
            snapshot.forEach((child) => {
                publishersCache[child.key] = child.val().name || "Untitled";
            });
        }

        return publishersCache;

    } catch (error) {
        console.error("Error loading publishers:", error);
        return {};
    }
}

// Display games list
function displayGames(snapshot) {
    const tbody = document.getElementById("games-tbody");
    const messageDiv = document.getElementById("games-message");

    tbody.replaceChildren();
    messageDiv.textContent = "";
    messageDiv.className = "";

    if (!snapshot.exists()) {
        messageDiv.textContent = "No games found. Add your first game!";
        messageDiv.className = "success";
        return;
    }

    snapshot.forEach((child) => {
        const gameId = child.key;
        const data = child.val();

        const row = document.createElement("tr");

        // Name
        const nameCell = document.createElement("td");
        nameCell.textContent = data.name || "Untitled";
        row.appendChild(nameCell);

        // Publisher
        const publisherCell = document.createElement("td");
        publisherCell.textContent = publishersCache[data.publisherId] || "Unknown";
        row.appendChild(publisherCell);

        // Slug
        const slugCell = document.createElement("td");
        slugCell.textContent = data.slug || "";
        row.appendChild(slugCell);

        // Status
        const statusCell = document.createElement("td");
        statusCell.textContent = data.status || "draft";
        row.appendChild(statusCell);

        // Created
        const createdCell = document.createElement("td");
        if (data.createdAt) {
            const date = new Date(data.createdAt);
            createdCell.textContent = date.toLocaleDateString();
        } else {
            createdCell.textContent = "";
        }
        row.appendChild(createdCell);

        // Actions
        const actionsCell = document.createElement("td");

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "btn btn-primary";
        editBtn.addEventListener("click", () => {
            editGame(gameId);
        });
        actionsCell.appendChild(editBtn);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "btn btn-danger";
        deleteBtn.addEventListener("click", () => {
            confirmDeleteGame(gameId, data.name);
        });
        actionsCell.appendChild(deleteBtn);

        row.appendChild(actionsCell);
        tbody.appendChild(row);
    });
}

// Load games list
export function loadGames() {
    const addBtn = document.getElementById("add-game-btn");
    const messageDiv = document.getElementById("games-message");

    // Load publishers first
    loadPublishersForDropdown().then(() => {
        if (addBtn) {
            addBtn.addEventListener("click", () => {
                addGame();
            });
        }

        // Listen for changes
        gamesListener = onValue(
            ref(database, "/games"),
            (snapshot) => {
                displayGames(snapshot);
            },
            (error) => {
                messageDiv.textContent = "Error loading games: " + error.message;
                messageDiv.className = "error";
            }
        );
    });
}

// Add game
function addGame() {
    // Clean up listener temporarily
    if (gamesListener) {
        gamesListener();
    }

    document.getElementById("content").innerHTML = "";

    fetch("views/game-form.html")
        .then(response => response.text())
        .then(html => {
            document.getElementById("content").innerHTML = html;

            const titleEl = document.getElementById("form-title");
            titleEl.textContent = "Add Game";

            const form = document.getElementById("game-form");
            const cancelBtn = document.getElementById("cancel-game-btn");
            const publisherSelect = document.getElementById("game-publisher");
            const imageInput = document.getElementById("game-image");
            const imagePreview = document.getElementById("image-preview");
            const messageDiv = document.getElementById("game-message");

            messageDiv.textContent = "";
            messageDiv.className = "";

            // Clear form
            form.reset();
            imagePreview.replaceChildren();

            // Populate publisher dropdown
            publisherSelect.replaceChildren();
            const defaultOption = document.createElement("option");
            defaultOption.value = "";
            defaultOption.textContent = "Select Publisher";
            publisherSelect.appendChild(defaultOption);

            Object.entries(publishersCache).forEach(([id, name]) => {
                const option = document.createElement("option");
                option.value = id;
                option.textContent = name;
                publisherSelect.appendChild(option);
            });

            // Handle image preview
            imageInput.addEventListener("change", (e) => {
                imagePreview.replaceChildren();
                const file = e.target.files[0];
                if (file) {
                    const img = document.createElement("img");
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        img.src = event.target.result;
                        imagePreview.appendChild(img);
                    };
                    reader.readAsDataURL(file);
                }
            });

            // Handle form submission
            form.addEventListener("submit", async (e) => {
                e.preventDefault();

                const name = document.getElementById("game-name").value;
                const publisherId = document.getElementById("game-publisher").value;
                const url = document.getElementById("game-url").value;
                const bggRating = parseFloat(document.getElementById("game-bgg-rating").value);
                const bggUrl = document.getElementById("game-bgg-url").value;
                const releaseDate = document.getElementById("game-release-date").value;
                const status = document.getElementById("game-status").value;
                const imageFile = imageInput.files[0];

                // Get selected mechanics
                const mechanicsSelect = document.getElementById("game-mechanics");
                const mechanics = Array.from(mechanicsSelect.selectedOptions).map(opt => opt.value);

                messageDiv.textContent = "";
                messageDiv.className = "";

                // Validation
                if (!name.trim() || !publisherId || !url.trim() || isNaN(bggRating) || !bggUrl.trim() || !releaseDate || !status || !imageFile) {
                    messageDiv.textContent = "Please fill in all required fields including an image.";
                    messageDiv.className = "error";
                    return;
                }

                if (bggRating < 0 || bggRating > 10) {
                    messageDiv.textContent = "BGG Rating must be between 0 and 10.";
                    messageDiv.className = "error";
                    return;
                }

                try {
                    // Generate slug
                    const slug = generateSlug(name);

                    // Check slug uniqueness
                    const slugUnique = await isSlugUnique(slug);
                    if (!slugUnique) {
                        messageDiv.textContent = "A game with this name already exists.";
                        messageDiv.className = "error";
                        return;
                    }

                    // Show upload progress
                    const progressDiv = document.getElementById("upload-progress");
                    progressDiv.style.display = "block";

                    // Upload image
                    const timestamp = Date.now();
                    const filename = timestamp + "-" + imageFile.name;
                    const imagePath = "games/" + filename;
                    const fileRef = storageRef(storage, imagePath);

                    await uploadBytes(fileRef, imageFile);
                    const imageUrl = await getDownloadURL(fileRef);

                    progressDiv.style.display = "none";

                    // Create game
                    const gamesRef = ref(database, "/games");
                    const newGameRef = push(gamesRef);

                    await set(newGameRef, {
                        name: name,
                        publisherId: publisherId,
                        url: url,
                        bggRating: bggRating,
                        bggUrl: bggUrl,
                        releaseDate: releaseDate,
                        slug: slug,
                        status: status,
                        mechanics: mechanics.length > 0 ? mechanics : [],
                        imageUrl: imageUrl,
                        imagePath: imagePath,
                        createdAt: serverTimestamp(),
                        updatedAt: serverTimestamp()
                    });

                    messageDiv.textContent = "Game created successfully!";
                    messageDiv.className = "success";

                    setTimeout(() => {
                        loadGames();
                        const container = document.getElementById("content");
                        fetch("views/games.html")
                            .then(response => response.text())
                            .then(html => {
                                container.innerHTML = html;
                                loadGames();
                            });
                    }, 1000);

                } catch (error) {
                    progressDiv.style.display = "none";
                    messageDiv.textContent = "Error creating game: " + error.message;
                    messageDiv.className = "error";
                }
            });

            // Handle cancel
            cancelBtn.addEventListener("click", () => {
                const container = document.getElementById("content");
                fetch("views/games.html")
                    .then(response => response.text())
                    .then(html => {
                        container.innerHTML = html;
                        loadGames();
                    });
            });
        });
}

// Edit game
function editGame(gameId) {
    // Clean up listener temporarily
    if (gamesListener) {
        gamesListener();
    }

    get(child(ref(database), "games/" + gameId))
        .then(snapshot => {
            if (!snapshot.exists()) {
                console.error("Game not found");
                return;
            }

            const game = snapshot.val();

            document.getElementById("content").innerHTML = "";

            fetch("views/game-form.html")
                .then(response => response.text())
                .then(html => {
                    document.getElementById("content").innerHTML = html;

                    const titleEl = document.getElementById("form-title");
                    titleEl.textContent = "Edit Game";

                    const form = document.getElementById("game-form");
                    const cancelBtn = document.getElementById("cancel-game-btn");
                    const nameInput = document.getElementById("game-name");
                    const publisherSelect = document.getElementById("game-publisher");
                    const urlInput = document.getElementById("game-url");
                    const bggRatingInput = document.getElementById("game-bgg-rating");
                    const bggUrlInput = document.getElementById("game-bgg-url");
                    const releaseDateInput = document.getElementById("game-release-date");
                    const statusInput = document.getElementById("game-status");
                    const mechanicsSelect = document.getElementById("game-mechanics");
                    const imageInput = document.getElementById("game-image");
                    const imagePreview = document.getElementById("image-preview");
                    const messageDiv = document.getElementById("game-message");

                    messageDiv.textContent = "";
                    messageDiv.className = "";

                    // Fill form with existing data
                    nameInput.value = game.name || "";
                    urlInput.value = game.url || "";
                    bggRatingInput.value = game.bggRating || "";
                    bggUrlInput.value = game.bggUrl || "";
                    releaseDateInput.value = game.releaseDate || "";
                    statusInput.value = game.status || "draft";

                    // Populate publisher dropdown
                    publisherSelect.replaceChildren();
                    const defaultOption = document.createElement("option");
                    defaultOption.value = "";
                    defaultOption.textContent = "Select Publisher";
                    publisherSelect.appendChild(defaultOption);

                    Object.entries(publishersCache).forEach(([id, name]) => {
                        const option = document.createElement("option");
                        option.value = id;
                        option.textContent = name;
                        if (id === game.publisherId) {
                            option.selected = true;
                        }
                        publisherSelect.appendChild(option);
                    });

                    // Select existing mechanics
                    if (game.mechanics && Array.isArray(game.mechanics)) {
                        Array.from(mechanicsSelect.options).forEach(option => {
                            option.selected = game.mechanics.includes(option.value);
                        });
                    }

                    // Show existing image
                    if (game.imageUrl) {
                        const img = document.createElement("img");
                        img.src = game.imageUrl;
                        imagePreview.appendChild(img);

                        const p = document.createElement("p");
                        p.textContent = "Current image. Select a new file to replace.";
                        imagePreview.appendChild(p);
                    }

                    // Handle image preview
                    imageInput.addEventListener("change", (e) => {
                        const files = imagePreview.querySelectorAll("img");
                        if (files.length > 0) {
                            files[0].remove();
                        }
                        const p = imagePreview.querySelector("p");
                        if (p) {
                            p.remove();
                        }

                        const file = e.target.files[0];
                        if (file) {
                            const img = document.createElement("img");
                            const reader = new FileReader();
                            reader.onload = (event) => {
                                img.src = event.target.result;
                                imagePreview.appendChild(img);
                            };
                            reader.readAsDataURL(file);
                        }
                    });

                    // Handle form submission
                    form.addEventListener("submit", async (e) => {
                        e.preventDefault();

                        const name = nameInput.value;
                        const publisherId = publisherSelect.value;
                        const url = urlInput.value;
                        const bggRating = parseFloat(bggRatingInput.value);
                        const bggUrl = bggUrlInput.value;
                        const releaseDate = releaseDateInput.value;
                        const status = statusInput.value;
                        const imageFile = imageInput.files[0];

                        // Get selected mechanics
                        const mechanics = Array.from(mechanicsSelect.selectedOptions).map(opt => opt.value);

                        messageDiv.textContent = "";
                        messageDiv.className = "";

                        // Validation
                        if (!name.trim() || !publisherId || !url.trim() || isNaN(bggRating) || !bggUrl.trim() || !releaseDate || !status) {
                            messageDiv.textContent = "Please fill in all required fields.";
                            messageDiv.className = "error";
                            return;
                        }

                        if (bggRating < 0 || bggRating > 10) {
                            messageDiv.textContent = "BGG Rating must be between 0 and 10.";
                            messageDiv.className = "error";
                            return;
                        }

                        try {
                            // Generate slug
                            const slug = generateSlug(name);

                            // Check slug uniqueness (excluding current game)
                            if (game.slug !== slug) {
                                const slugUnique = await isSlugUnique(slug, gameId);
                                if (!slugUnique) {
                                    messageDiv.textContent = "A game with this name already exists.";
                                    messageDiv.className = "error";
                                    return;
                                }
                            }

                            // Show upload progress
                            const progressDiv = document.getElementById("upload-progress");
                            if (imageFile) {
                                progressDiv.style.display = "block";
                            }

                            // Handle image upload
                            let imageUrl = game.imageUrl;
                            let imagePath = game.imagePath;

                            if (imageFile) {
                                // Delete old image
                                if (game.imagePath) {
                                    try {
                                        await deleteObject(storageRef(storage, game.imagePath));
                                    } catch (error) {
                                        console.error("Error deleting old image:", error);
                                    }
                                }

                                // Upload new image
                                const timestamp = Date.now();
                                const filename = timestamp + "-" + imageFile.name;
                                imagePath = "games/" + filename;
                                const fileRef = storageRef(storage, imagePath);

                                await uploadBytes(fileRef, imageFile);
                                imageUrl = await getDownloadURL(fileRef);

                                progressDiv.style.display = "none";
                            }

                            // Update game
                            const gameRef = ref(database, "/games/" + gameId);

                            await update(gameRef, {
                                name: name,
                                publisherId: publisherId,
                                url: url,
                                bggRating: bggRating,
                                bggUrl: bggUrl,
                                releaseDate: releaseDate,
                                slug: slug,
                                status: status,
                                mechanics: mechanics.length > 0 ? mechanics : [],
                                imageUrl: imageUrl,
                                imagePath: imagePath,
                                updatedAt: serverTimestamp()
                            });

                            messageDiv.textContent = "Game updated successfully!";
                            messageDiv.className = "success";

                            setTimeout(() => {
                                loadGames();
                                const container = document.getElementById("content");
                                fetch("views/games.html")
                                    .then(response => response.text())
                                    .then(html => {
                                        container.innerHTML = html;
                                        loadGames();
                                    });
                            }, 1000);

                        } catch (error) {
                            progressDiv.style.display = "none";
                            messageDiv.textContent = "Error updating game: " + error.message;
                            messageDiv.className = "error";
                        }
                    });

                    // Handle cancel
                    cancelBtn.addEventListener("click", () => {
                        const container = document.getElementById("content");
                        fetch("views/games.html")
                            .then(response => response.text())
                            .then(html => {
                                container.innerHTML = html;
                                loadGames();
                            });
                    });
                });
        })
        .catch(error => {
            console.error("Error loading game:", error);
        });
}

// Confirm delete game
function confirmDeleteGame(gameId, gameName) {
    const confirmed = confirm("Are you sure you want to delete " + gameName + "? This cannot be undone.");

    if (confirmed) {
        deleteGame(gameId);
    }
}

// Delete game
async function deleteGame(gameId) {
    try {
        const messageDiv = document.getElementById("games-message");
        messageDiv.textContent = "";
        messageDiv.className = "";

        // Get game data for image deletion
        const snapshot = await get(child(ref(database), "games/" + gameId));
        const game = snapshot.val();

        // Delete image from storage
        if (game.imagePath) {
            try {
                await deleteObject(storageRef(storage, game.imagePath));
            } catch (error) {
                console.error("Error deleting image:", error);
            }
        }

        // Delete from database
        const gameRef = ref(database, "/games/" + gameId);
        await remove(gameRef);

        messageDiv.textContent = "Game deleted successfully!";
        messageDiv.className = "success";

    } catch (error) {
        const messageDiv = document.getElementById("games-message");
        messageDiv.textContent = "Error deleting game: " + error.message;
        messageDiv.className = "error";
    }
}

export function cleanupGames() {
    if (gamesListener) {
        gamesListener();
        gamesListener = null;
    }
}
