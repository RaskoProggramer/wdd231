
const API_URL = "https://www.googleapis.com/books/v1/volumes";

const bookGrid = document.querySelector("#book-grid");
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#book-search");
const bookStatus = document.querySelector("#book-status");

const BOOKS_PER_PAGE = 12;

let currentSearchTerm = "subject:Self-development";
let currentStartIndex = 0;
let isLoading = false;

const loadMoreButton = document.querySelector("#load-more");

// Fetch books from Google Books API

async function fetchBooks(searchTerm = currentSearchTerm, loadMore = false) {

    if (isLoading) return;

    isLoading = true;
    loadMoreButton.disabled = true;

    if (!loadMore) {
        currentSearchTerm = searchTerm;
        currentStartIndex = 0;
        bookGrid.innerHTML = "";
    }

    bookStatus.textContent = "Loading books...";

    try {
        const params = new URLSearchParams({
            q: currentSearchTerm,
            maxResults: BOOKS_PER_PAGE,
            startIndex: currentStartIndex,
            orderBy: "relevance",
            printType: "books",
            key: "AIzaSyDo6NHUOx89gVwhQXfvFwQl2xWlX8V5Ugo"
        });

        const response = await fetch(`${API_URL}?${params}`);

        const data = await response.json();

        if (!response.ok) {
            console.error("Google Books API error details:", data);
            throw new Error(
                data.error?.message || `Request failed: ${response.status}`
            );
        }

        

        if (!data.items || data.items.length === 0) {
            bookStatus.textContent = "No more books available.";
            loadMoreButton.hidden = true;
            return;
        }

        displayBooks(data.items);

        currentStartIndex += data.items.length;

        bookStatus.textContent =
            `Showing ${currentStartIndex} of ${data.totalItems} books.`;

        // Hide button when there are no more results
        loadMoreButton.hidden =
            currentStartIndex >= data.totalItems;

    } catch (error) {
        console.error("Book API error:", error);
        bookStatus.textContent = "Unable to load books. Please try again.";
    } finally {
        isLoading = false;
        loadMoreButton.disabled = false;
    }
}


// Display books dynamically
function displayBooks(books) {

    books.forEach((book) => {

        const info = book.volumeInfo || {};

        const title = info.title || "Untitled";
        const authors = info.authors?.join(", ") || "Unknown author";
        const published = info.publishedDate || "Not available";

        const image =
            info.imageLinks?.thumbnail?.replace("http://", "https://") ||
            "images/site-logo.png";

        const previewLink = info.previewLink || "#";

        const card = document.createElement("article");
        card.classList.add("book-card");

        const cover = document.createElement("img");
        cover.src = image;
        cover.alt = `Cover of ${title}`;
        cover.loading = "lazy";

        cover.onerror = () => {
            cover.onerror = null;
            cover.src = "./images/site-logo.png";
        };

        const details = document.createElement("div");
        details.classList.add("book-details");

        const heading = document.createElement("h2");
        heading.textContent = title;

        const author = document.createElement("p");
        author.textContent = `By: ${authors}`;

        const date = document.createElement("p");
        date.textContent = `Published: ${published}`;

        const link = document.createElement("a");
        link.href = previewLink;
        link.textContent = "View Book";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        details.append(heading, author, date, link);
        card.append(cover, details);

        bookGrid.appendChild(card);
    });
}

// Search books
searchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const searchTerm = searchInput.value.trim();

    if (searchTerm) {
        fetchBooks(searchTerm);
    }
});

// Load initial books
fetchBooks();
