import "./productcard.css";

function Product({ product }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />

      <h2>{product.name}</h2>

      <p className="category">{product.category}</p>

      <p className="price">{product.price}</p>

      <button>Add to Cart</button>
    </div>
  );
}

export default Product;
