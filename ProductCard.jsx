import { useCart } from "../contexts/CartContext";

function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <div className="card">
      <h3>{product.name}</h3>

      <p>{product.price} EGP</p>

      <button onClick={() => addItem(product)}>
        Add To Cart
      </button>
    </div>
  );
}

export default ProductCard;