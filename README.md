# My Pokédex v2

A modern, responsive Pokédex web app built with Vue 3 and Tailwind CSS. Browse, search, and view Pokémon details, moves, evolutions, and manage your favorites. Mobile-first design with smooth navigation and persistent favorites.

## Features

- Browse all Pokémon with images and types
- Search by name or number
- View detailed stats, moves, and evolution chains
- Add/remove favorites (persisted in browser)
- Responsive: mobile, tablet, desktop layouts
- Lightbox for Pokémon images
- Sorting: alphabetical and numerical (asc/desc)

## Getting Started

### Prerequisites

- Node.js (v16+ recommended)
- npm

### Installation

1. Clone the repository:
   ```sh
   git clone https://github.com/IDavidGI/MyPokedex_v2.git
   cd MyPokedex_v2
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the development server:
   ```sh
   npm run dev
   ```
4. Open your browser and visit `http://localhost:3000`

## Usage

- Click Pokémon to view details (mobile: navigates, desktop: shows on right)
- Use the search bar to filter Pokémon
- Click the heart icon to add/remove favorites
- Access favorites via the menu button
- Sort Pokémon using the sorting button (A-Z, Z-A, number asc/desc)

## Tech Stack

- [Vue 3](https://vuejs.org/) + Composition API
- [Node.js](https://nodejs.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Vue Router](https://router.vuejs.org/)

## Contributing

Pull requests are welcome!

## Credits

Pokémon data from [PokéAPI](https://pokeapi.co/).

## Screenshots

Below are screenshots of the Pokédex app in action:

| Home (Phone)                           | Favorites (Phone)                           | Details (Phone)                           |
| -------------------------------------- | ------------------------------------------- | ----------------------------------------- |
| ![](public/screenshots/Phone-main.png) | ![](public/screenshots/Phone-favorites.png) | ![](public/screenshots/Phone-details.png) |

| Home (iPad)                           | Favorites (iPad)                           |
| ------------------------------------- | ------------------------------------------ |
| ![](public/screenshots/Ipad-main.png) | ![](public/screenshots/Ipad-favorites.png) |

> Screenshots are located in `public/screenshots/`. Update or add more images as needed.

---

Enjoy your Pokédex experience!
