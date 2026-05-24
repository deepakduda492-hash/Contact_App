# 📒 Contact Book

A lightweight, browser-based contact manager built with vanilla HTML, CSS, and JavaScript. No frameworks, no backend — just open it and go.

## Features

- **Add contacts** with name, phone number, and an optional email address
- **Mark favorites** — favorite contacts are always sorted to the top
- **Search** contacts in real time by name
- **Delete** contacts with a single click
- **Persistent storage** — contacts are saved to `localStorage` and survive page refreshes

## Project Structure

```
├── index.html   # App markup and layout
├── style.css    # Styling (warm parchment theme, responsive)
└── script.js    # All app logic — CRUD, search, localStorage
```

## Getting Started

No build step or install required.

1. Clone or download the repository.
2. Open `index.html` in any modern browser.

```bash
git clone https://github.com/your-username/contact-book.git
cd contact-book
open index.html   # macOS
# or double-click index.html on Windows/Linux
```

## Usage

| Action | How |
|---|---|
| Add a contact | Fill in the form and click **Add Contact** |
| Mark as favorite | Check **Mark as favorite** before adding, or click **Favorite** on a card |
| Search | Type in the search box — results filter instantly |
| Delete | Click **Delete** on any contact card |

## Validation

- **Name** and **Phone** are required fields.
- Phone must be exactly **10 digits** (numbers only).
- Email is optional but must be a valid email format if provided.

## Browser Support

Works in all modern browsers that support `localStorage` (Chrome, Firefox, Safari, Edge).

## License

MIT
