import { useCart } from "../contexts/CartContext";

function CartSidebar() {
  const { items, removeItem, total } = useCart();

  return (
    <div className="cart">

      <h2>Shopping Cart</h2>

      {items.length === 0 ? (
        <p>Cart is Empty</p>
      ) : (
        <>
          {items.map((item) => (
            <div
              key={item.id}
              className="cart-item"
            >
              <div>
                <h4>{item.name}</h4>
                <p>
                  {item.qty} × {item.price} EGP
                </p>
              </div>

              <button
                onClick={() => removeItem(item.id)}
              >
                Remove
              </button>
            </div>
          ))}

          <h3>Total : {total} EGP</h3>
        </>
      )}
    </div>
  );
}

export default CartSidebar;