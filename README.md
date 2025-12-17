# React Product List App

## Overview
This React app displays a list of products using static data. It demonstrates component-based architecture, conditional rendering, and props usage.

## Features

### 1. Product Data
- Stored in a separate file (`products.js`) as an array of objects.
- Each product has:
  - `id`, `name`, `price`, `image`, `inStock`, `isFeatured`.

### 2. ProductCard Component
- Displays product **image**, **name**, and **price**.
- Conditional rendering:
  - “Out of Stock” badge if `inStock` is false.
  - “Featured” label if `isFeatured` is true.
  - Different CSS class if out of stock.
  - “Premium Product” text if price > 100.
  - Image does not render if missing.

### 3. ProductList Component
- Receives product array as props.
- Uses `.map()` to render `ProductCard` components.
- Uses `key` correctly for each item.
- Shows “No products available at the moment.” if the array is empty.

### 4. App Component
- Imports and renders `ProductList`.
- Passes the product array as props.
- Contains no logic other than rendering.

## Folder Structure

```
├─ components/
│ ├─ ProductCard.jsx
│ └─ ProductList.jsx
├─ products.js
├─ App.js
└─ App.css
```
## Usage
1. Install dependencies:

```bash
npm install
```

### Technologies

- React
- JavaScript (ES6+)
- Tailwind 


### Author
 Thomas Addisu
