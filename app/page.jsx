"use client";

import { useState } from "react";
import SearchBar from "../components/SearchBar";
import ProductTable from "../components/ProductTable";

const PRODUCTS = [
  { id: 1, name: "Apple", category: "Fruits", price: 1.0, inStock: true },
  { id: 2, name: "Dragonfruit", category: "Fruits", price: 3.5, inStock: true },
  {
    id: 3,
    name: "Passionfruit",
    category: "Fruits",
    price: 2.75,
    inStock: false,
  },
  { id: 4, name: "Spinach", category: "Vegetables", price: 1.5, inStock: true },
  {
    id: 5,
    name: "Pumpkin",
    category: "Vegetables",
    price: 4.0,
    inStock: false,
  },
  { id: 6, name: "Peas", category: "Vegetables", price: 0.99, inStock: true },
];

export default function Home() {
  const [filterText, setFilterText] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);

  return (
    <main
      style={{
        padding: "2rem",
        fontFamily: "sans-serif",
      }}
    >
      <section
        style={{
          maxWidth: "480px",
          background: "white",
          padding: "1.5rem",
          borderRadius: "12px",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
        }}
      >
        <h1 style={{ marginTop: 0 }}>Product Table</h1>
        <p>Lab 7.08 -- Thinking in React</p>
        <SearchBar
          filterText={filterText}
          inStockOnly={inStockOnly}
          onFilterTextChange={setFilterText}
          onInStockOnlyChange={setInStockOnly}
        />
        <ProductTable
          products={PRODUCTS}
          filterText={filterText}
          inStockOnly={inStockOnly}
        />
      </section>
    </main>
  );
}
