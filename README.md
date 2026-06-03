# Thinking in React Lab

This is the completed **Lab 7.08 -- Thinking in React** project.

## Features

- Search products by name
- Filter products to show only in-stock items
- Group products by category
- Display out-of-stock products in red
- Controlled form components using `useState`
- Component hierarchy based on the Thinking in React process

## Project Structure

```text
thinking-react/
├── app/
│   ├── layout.jsx
│   ├── page.jsx
│   └── globals.css
├── components/
│   ├── SearchBar.jsx
│   ├── ProductTable.jsx
│   ├── ProductCategoryRow.jsx
│   └── ProductRow.jsx
├── package.json
└── README.md
```

## Run Locally

```bash
npm install
npm run dev
```

Then open:

```text
http://localhost:3000
```

## Test Checklist

- All six products display by default.
- Searching `apple` shows only Apple.
- Searching `p` shows matching products containing `p`.
- Checking **Only show products in stock** hides Passionfruit and Pumpkin.
- Search and checkbox filters work together.
- Out-of-stock products are red when visible.
