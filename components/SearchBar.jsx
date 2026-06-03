"use client";

function SearchBar({
  filterText,
  inStockOnly,
  onFilterTextChange,
  onInStockOnlyChange,
}) {
  return (
    <div style={{ marginBottom: "1rem" }}>
      <div>
        <input
          type="text"
          value={filterText}
          onChange={(event) => onFilterTextChange(event.target.value)}
          placeholder="Search..."
          style={{ padding: "0.5rem", width: "200px", marginBottom: "0.5rem" }}
        />
      </div>
      <label>
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(event) => onInStockOnlyChange(event.target.checked)}
        />{" "}
        Only show products in stock
      </label>
    </div>
  );
}

export default SearchBar;
