function ProductRow({ product }) {
  const nameStyle = product.inStock ? {} : { color: "red" };

  return (
    <tr>
      <td style={{ ...nameStyle, padding: "0.35rem 0" }}>{product.name}</td>
      <td style={{ padding: "0.35rem 0" }}>${product.price.toFixed(2)}</td>
    </tr>
  );
}

export default ProductRow;
