import React, { useContext } from "react";
import { CartContext } from "./ CartContext.js";
import { Link } from "react-router-dom";

function Cart() {
  const { cart, prod, removeFromCart } = useContext(CartContext);

  // Filter products that are actually in the cart (quantity > 0)
  const cartItems = prod.filter(product => cart[product.id] > 0);

  // Calculate total price
  const totalPrice = cartItems.reduce((total, product) => {
    return total + product.price * cart[product.id];
  }, 0);

  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: "center", marginTop: "2rem" }}>
        <h2>Your Cart is Empty</h2>
        <Link to="/home">Go Shopping</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Your Cart</h1>
      <table style={{ width: "100%", marginTop: "1rem", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ borderBottom: "1px solid black" }}>
            <th style={{ textAlign: "left" }}>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Subtotal</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map(product => (
            <tr key={product.id} style={{ borderBottom: "1px solid #ccc" }}>
              <td>{product.title}</td>
              <td>${product.price.toFixed(2)}</td>
              <td>{cart[product.id]}</td>
              <td>${(product.price * cart[product.id]).toFixed(2)}</td>
              <td>
                <button onClick={() => removeFromCart(product.id)}>Remove One</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ textAlign: "right", marginTop: "2rem", fontSize: "1.5rem" }}>
        <strong>Total: ${totalPrice.toFixed(2)}</strong>
      </div>
    </div>
  );
}

export default Cart;
