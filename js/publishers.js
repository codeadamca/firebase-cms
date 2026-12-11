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

let publishersListener = null;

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
        const publishersRef = ref(database, "/publishers");
        const snapshot = await get(publishersRef);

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

// Display publishers list
function displayPublishers(snapshot) {
    const tbody = document.getElementById("publishers-tbody");
    const messageDiv = document.getElementById("publishers-message");

    tbody.replaceChildren();
    messageDiv.textContent = "";
    messageDiv.className = "";

    if (!snapshot.exists()) {
        messageDiv.textContent = "No publishers found. Add your first publisher!";
        messageDiv.className = "success";
        return;
    }

    snapshot.forEach((child) => {
        const publisherId = child.key;
        const data = child.val();

        const row = document.createElement("tr");

        // Name
        const nameCell = document.createElement("td");
        nameCell.textContent = data.name || "Untitled";
        row.appendChild(nameCell);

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
            editPublisher(publisherId);
        });
        actionsCell.appendChild(editBtn);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "btn btn-danger";
        deleteBtn.addEventListener("click", () => {
            confirmDeletePublisher(publisherId, data.name);
        });
        actionsCell.appendChild(deleteBtn);

        row.appendChild(actionsCell);
        tbody.appendChild(row);
    });
}

// Load publishers list
export function loadPublishers() {
    const addBtn = document.getElementById("add-publisher-btn");
    const messageDiv = document.getElementById("publishers-message");

    if (addBtn) {
        addBtn.addEventListener("click", () => {
            addPublisher();
        });
    }

    // Listen for changes
    publishersListener = onValue(
        ref(database, "/publishers"),
        (snapshot) => {
            displayPublishers(snapshot);
        },
        (error) => {
            messageDiv.textContent = "Error loading publishers: " + error.message;
            messageDiv.className = "error";
        }
    );
}

// Add publisher
function addPublisher() {
    // Clean up listener temporarily
    if (publishersListener) {
        publishersListener();
    }

    document.getElementById("content").innerHTML = "";

    fetch("views/publisher-form.html")
        .then(response => response.text())
        .then(html => {
            document.getElementById("content").innerHTML = html;

            const titleEl = document.getElementById("form-title");
            titleEl.textContent = "Add Publisher";

            const form = document.getElementById("publisher-form");
            const cancelBtn = document.getElementById("cancel-publisher-btn");
            const logoInput = document.getElementById("publisher-logo");
            const logoPreview = document.getElementById("logo-preview");
            const messageDiv = document.getElementById("publisher-message");

            messageDiv.textContent = "";
            messageDiv.className = "";

            // Clear form
            form.reset();
            logoPreview.replaceChildren();

            // Handle logo preview
            logoInput.addEventListener("change", (e) => {
                logoPreview.replaceChildren();
                const file = e.target.files[0];
                if (file) {
                    const img = document.createElement("img");
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        img.src = event.target.result;
                        logoPreview.appendChild(img);
                    };
                    reader.readAsDataURL(file);
                }
            });

            // Handle form submission
            form.addEventListener("submit", async (e) => {
                e.preventDefault();

                const name = document.getElementById("publisher-name").value;
                const url = document.getElementById("publisher-url").value;
                const status = document.getElementById("publisher-status").value;
                const logoFile = logoInput.files[0];

                messageDiv.textContent = "";
                messageDiv.className = "";

                // Validation
                if (!name.trim() || !url.trim() || !status) {
                    messageDiv.textContent = "Please fill in all required fields.";
                    messageDiv.className = "error";
                    return;
                }

                try {
                    // Generate slug
                    const slug = generateSlug(name);

                    // Check slug uniqueness
                    const slugUnique = await isSlugUnique(slug);
                    if (!slugUnique) {
                        messageDiv.textContent = "A publisher with this name already exists.";
                        messageDiv.className = "error";
                        return;
                    }

                    // Show upload progress
                    const progressDiv = document.getElementById("upload-progress");
                    if (logoFile) {
                        progressDiv.style.display = "block";
                    }

                    // Upload logo if provided
                    let logoUrl = null;
                    let logoPath = null;

                    if (logoFile) {
                        const timestamp = Date.now();
                        const filename = timestamp + "-" + logoFile.name;
                        logoPath = "publishers/" + filename;
                        const fileRef = storageRef(storage, logoPath);

                        await uploadBytes(fileRef, logoFile);
                        logoUrl = await getDownloadURL(fileRef);

                        progressDiv.style.display = "none";
                    }

                    // Create publisher
                    const publishersRef = ref(database, "/publishers");
                    const newPublisherRef = push(publishersRef);

                    await set(newPublisherRef, {
                        name: name,
                        url: url,
                        slug: slug,
                        status: status,
                        logoUrl: logoUrl,
                        logoPath: logoPath,
                        createdAt: serverTimestamp(),
                        updatedAt: serverTimestamp()
                    });

                    messageDiv.textContent = "Publisher created successfully!";
                    messageDiv.className = "success";

                    setTimeout(() => {
                        loadPublishers();
                        // Reload the view
                        const container = document.getElementById("content");
                        fetch("views/publishers.html")
                            .then(response => response.text())
                            .then(html => {
                                container.innerHTML = html;
                                loadPublishers();
                            });
                    }, 1000);

                } catch (error) {
                    progressDiv.style.display = "none";
                    messageDiv.textContent = "Error creating publisher: " + error.message;
                    messageDiv.className = "error";
                }
            });

            // Handle cancel
            cancelBtn.addEventListener("click", () => {
                const container = document.getElementById("content");
                fetch("views/publishers.html")
                    .then(response => response.text())
                    .then(html => {
                        container.innerHTML = html;
                        loadPublishers();
                    });
            });
        });
}

// Edit publisher
function editPublisher(publisherId) {
    // Clean up listener temporarily
    if (publishersListener) {
        publishersListener();
    }

    get(child(ref(database), "publishers/" + publisherId))
        .then(snapshot => {
            if (!snapshot.exists()) {
                console.error("Publisher not found");
                return;
            }

            const publisher = snapshot.val();

            document.getElementById("content").innerHTML = "";

            fetch("views/publisher-form.html")
                .then(response => response.text())
                .then(html => {
                    document.getElementById("content").innerHTML = html;

                    const titleEl = document.getElementById("form-title");
                    titleEl.textContent = "Edit Publisher";

                    const form = document.getElementById("publisher-form");
                    const cancelBtn = document.getElementById("cancel-publisher-btn");
                    const nameInput = document.getElementById("publisher-name");
                    const urlInput = document.getElementById("publisher-url");
                    const statusInput = document.getElementById("publisher-status");
                    const logoInput = document.getElementById("publisher-logo");
                    const logoPreview = document.getElementById("logo-preview");
                    const messageDiv = document.getElementById("publisher-message");

                    messageDiv.textContent = "";
                    messageDiv.className = "";

                    // Fill form with existing data
                    nameInput.value = publisher.name || "";
                    urlInput.value = publisher.url || "";
                    statusInput.value = publisher.status || "draft";

                    // Show existing logo
                    if (publisher.logoUrl) {
                        const img = document.createElement("img");
                        img.src = publisher.logoUrl;
                        logoPreview.appendChild(img);
                        
                        const p = document.createElement("p");
                        p.textContent = "Current logo. Select a new file to replace.";
                        logoPreview.appendChild(p);
                    }

                    // Handle logo preview
                    logoInput.addEventListener("change", (e) => {
                        const files = logoPreview.querySelectorAll("img");
                        if (files.length > 0) {
                            files[0].remove();
                        }
                        const p = logoPreview.querySelector("p");
                        if (p) {
                            p.remove();
                        }

                        const file = e.target.files[0];
                        if (file) {
                            const img = document.createElement("img");
                            const reader = new FileReader();
                            reader.onload = (event) => {
                                img.src = event.target.result;
                                logoPreview.appendChild(img);
                            };
                            reader.readAsDataURL(file);
                        }
                    });

                    // Handle form submission
                    form.addEventListener("submit", async (e) => {
                        e.preventDefault();

                        const name = nameInput.value;
                        const url = urlInput.value;
                        const status = statusInput.value;
                        const logoFile = logoInput.files[0];

                        messageDiv.textContent = "";
                        messageDiv.className = "";

                        // Validation
                        if (!name.trim() || !url.trim() || !status) {
                            messageDiv.textContent = "Please fill in all required fields.";
                            messageDiv.className = "error";
                            return;
                        }

                        try {
                            // Generate slug
                            const slug = generateSlug(name);

                            // Check slug uniqueness (excluding current publisher)
                            if (publisher.slug !== slug) {
                                const slugUnique = await isSlugUnique(slug, publisherId);
                                if (!slugUnique) {
                                    messageDiv.textContent = "A publisher with this name already exists.";
                                    messageDiv.className = "error";
                                    return;
                                }
                            }

                            // Show upload progress
                            const progressDiv = document.getElementById("upload-progress");
                            if (logoFile) {
                                progressDiv.style.display = "block";
                            }

                            // Handle logo upload
                            let logoUrl = publisher.logoUrl;
                            let logoPath = publisher.logoPath;

                            if (logoFile) {
                                // Delete old logo
                                if (publisher.logoPath) {
                                    try {
                                        await deleteObject(storageRef(storage, publisher.logoPath));
                                    } catch (error) {
                                        console.error("Error deleting old logo:", error);
                                    }
                                }

                                // Upload new logo
                                const timestamp = Date.now();
                                const filename = timestamp + "-" + logoFile.name;
                                logoPath = "publishers/" + filename;
                                const fileRef = storageRef(storage, logoPath);

                                await uploadBytes(fileRef, logoFile);
                                logoUrl = await getDownloadURL(fileRef);

                                progressDiv.style.display = "none";
                            }

                            // Update publisher
                            const publisherRef = ref(database, "/publishers/" + publisherId);

                            await update(publisherRef, {
                                name: name,
                                url: url,
                                slug: slug,
                                status: status,
                                logoUrl: logoUrl,
                                logoPath: logoPath,
                                updatedAt: serverTimestamp()
                            });

                            messageDiv.textContent = "Publisher updated successfully!";
                            messageDiv.className = "success";

                            setTimeout(() => {
                                loadPublishers();
                                const container = document.getElementById("content");
                                fetch("views/publishers.html")
                                    .then(response => response.text())
                                    .then(html => {
                                        container.innerHTML = html;
                                        loadPublishers();
                                    });
                            }, 1000);

                        } catch (error) {
                            progressDiv.style.display = "none";
                            messageDiv.textContent = "Error updating publisher: " + error.message;
                            messageDiv.className = "error";
                        }
                    });

                    // Handle cancel
                    cancelBtn.addEventListener("click", () => {
                        const container = document.getElementById("content");
                        fetch("views/publishers.html")
                            .then(response => response.text())
                            .then(html => {
                                container.innerHTML = html;
                                loadPublishers();
                            });
                    });
                });
        })
        .catch(error => {
            console.error("Error loading publisher:", error);
        });
}

// Confirm delete publisher
async function confirmDeletePublisher(publisherId, publisherName) {
    // Check if any games use this publisher
    try {
        const gamesRef = ref(database, "/games");
        const snapshot = await get(gamesRef);

        let gamesUsingPublisher = 0;

        if (snapshot.exists()) {
            snapshot.forEach((child) => {
                const data = child.val();
                if (data.publisherId === publisherId) {
                    gamesUsingPublisher++;
                }
            });
        }

        if (gamesUsingPublisher > 0) {
            const messageDiv = document.getElementById("publishers-message");
            messageDiv.textContent = "Cannot delete publisher. " + gamesUsingPublisher + " game(s) are associated with this publisher.";
            messageDiv.className = "error";
            return;
        }

        // Show confirmation dialog
        const confirmed = confirm("Are you sure you want to delete " + publisherName + "? This cannot be undone.");

        if (confirmed) {
            deletePublisher(publisherId);
        }

    } catch (error) {
        console.error("Error checking games:", error);
        const messageDiv = document.getElementById("publishers-message");
        messageDiv.textContent = "Error: " + error.message;
        messageDiv.className = "error";
    }
}

// Delete publisher
async function deletePublisher(publisherId) {
    try {
        const messageDiv = document.getElementById("publishers-message");
        messageDiv.textContent = "";
        messageDiv.className = "";

        // Get publisher data for logo deletion
        const snapshot = await get(child(ref(database), "publishers/" + publisherId));
        const publisher = snapshot.val();

        // Delete logo from storage
        if (publisher.logoPath) {
            try {
                await deleteObject(storageRef(storage, publisher.logoPath));
            } catch (error) {
                console.error("Error deleting logo:", error);
            }
        }

        // Delete from database
        const publisherRef = ref(database, "/publishers/" + publisherId);
        await remove(publisherRef);

        messageDiv.textContent = "Publisher deleted successfully!";
        messageDiv.className = "success";

    } catch (error) {
        const messageDiv = document.getElementById("publishers-message");
        messageDiv.textContent = "Error deleting publisher: " + error.message;
        messageDiv.className = "error";
    }
}

export function cleanupPublishers() {
    if (publishersListener) {
        publishersListener();
        publishersListener = null;
    }
}
