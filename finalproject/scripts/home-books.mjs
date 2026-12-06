const bookGrid = document.querySelector("#home-book-grid");
const bookStatus = document.querySelector("#home-book-status");
const refreshButton = document.querySelector("#refresh-books");

const bookModal = document.querySelector("#book-modal");
const modalContent = document.querySelector("#modal-book-content");
const closeModal = document.querySelector("#close-modal");

let selectedBooks = [];

// Fetch books from Google Books API
async function fetchRandomBooks() {
    bookStatus.textContent = "Finding books for you...";
    bookGrid.innerHTML = "";
    refreshButton.disabled = true;

    try {
        const url = new URL(
            "https://www.googleapis.com/books/v1/volumes"
        );

        url.search = new URLSearchParams({
            q: "subject:fiction",
            maxResults: "40",
            orderBy: "relevance",
            printType: "books",
            key: "AIzaSyDo6NHUOx89gVwhQXfvFwQl2xWlX8V5Ugo"
        });

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error?.message || "Unable to load books."
            );
        }

        if (!data.items || data.items.length < 3) {
            throw new Error("Not enough books were found.");
        }

        // Randomly shuffle the results
        const shuffledBooks = [...data.items];

        for (let i = shuffledBooks.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [shuffledBooks[i], shuffledBooks[j]] =
                [shuffledBooks[j], shuffledBooks[i]];
        }

        // Select three different books
        selectedBooks = shuffledBooks.slice(0, 3);

        displayBooks(selectedBooks);

        bookStatus.textContent = "";
    } catch (error) {
        console.error("Book loading error:", error);
        bookStatus.textContent =
            "Sorry, we could not load books. Please try again.";
    } finally {
        refreshButton.disabled = false;
    }
}

// Display the three selected books
function displayBooks(books) {
    bookGrid.innerHTML = "";

    books.forEach((book, index) => {
        const info = book.volumeInfo;

        const card = document.createElement("article");
        card.classList.add("book-card");

        const cover = document.createElement("img");
        cover.alt = `Cover of ${info.title || "Untitled book"}`;

        const imageUrl = info.imageLinks?.thumbnail
            ?.replace("http://", "https://");

        if (imageUrl) {
            cover.src = imageUrl;
        } else {
            cover.hidden = true;
        }

        cover.onerror = () => {
            cover.hidden = true;
        };

        const title = document.createElement("h3");
        title.textContent = info.title || "Untitled book";

        const author = document.createElement("p");
        author.textContent = info.authors?.join(", ") || "Author unknown";

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "View Details";
        button.classList.add("book-details");

        button.addEventListener("click", () => {
            openBookModal(index);
        });

        card.append(cover, title, author, button);
        bookGrid.appendChild(card);
    });
}

// Open modal with selected book details
function openBookModal(index) {
    const book = selectedBooks[index];
    const info = book.volumeInfo;

    modalContent.innerHTML = "";

    const title = document.createElement("h2");
    title.textContent = info.title || "Untitled book";

    const author = document.createElement("p");
    author.textContent =
        `Author: ${info.authors?.join(", ") || "Unknown"}`;

    const description = document.createElement("p");
    description.textContent =
        info.description || "No description available.";

    const publisher = document.createElement("p");
    publisher.textContent =
        `Publisher: ${info.publisher || "Not available"}`;

    const preview = document.createElement("a");
    preview.textContent = "Preview this book";
    preview.href = info.previewLink || "#";
    preview.target = "_blank";
    preview.rel = "noopener noreferrer";

    if (!info.previewLink) {
        preview.hidden = true;
    }

    modalContent.append(
        title,
        author,
        description,
        publisher,
        preview
    );

    bookModal.showModal();
}

// Close modal
closeModal.addEventListener("click", () => {
    bookModal.close();
});

// Close when clicking outside the modal content
bookModal.addEventListener("click", (event) => {
    if (event.target === bookModal) {
        bookModal.close();
    }
});

// Load books when homepage opens
refreshButton.addEventListener("click", fetchRandomBooks);

fetchRandomBooks();
