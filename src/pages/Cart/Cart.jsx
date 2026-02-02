import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  decreaseQty,
  increaseQty,
  removeFromCart,
  clearCart,
} from "../../features/cart/cartSlice";
import Header from "../../componets/Header/Header";
import Navbar from "../../componets/Navbar/Navbar";
import Footer from "../../componets/Footer/Footer";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.cartItems);

  // Safety check - ensure it's an array
  const safeCartItems = Array.isArray(cartItems) ? cartItems : [];

  const total = safeCartItems.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  const handleClearCart = () => {
    if (window.confirm("Are you sure you want to clear the cart?")) {
      dispatch(clearCart());
    }
  };

  return (
    <div >
      <Header/>
      <Navbar/>
      <h1>Shopping Cart</h1>

      {safeCartItems.length === 0 ? (
        <div>
          <p>Your cart is empty</p>
          <button onClick={() => navigate("/")}>Continue Shopping</button>
        </div>
      ) : (
        <>
          <button onClick={handleClearCart}>Clear Cart</button>

          <div>
            {safeCartItems.map((item) => (
              <div key={item.id}>
                <img src={item.image} alt={item.title} />
                <div style={{ flex: 1 }}>
                  <h4>{item.title}</h4>
                  <p>Price: ₹{item.price}</p>
                  <p>Quantity: {item.quantity}</p>
                  <p>
                    <strong>
                      Subtotal: ₹{(item.price * item.quantity).toFixed(2)}
                    </strong>
                  </p>
                </div>
                <div>
                  <button onClick={() => dispatch(increaseQty(item))}>
                    ➕ Increase
                  </button>
                  <button onClick={() => dispatch(decreaseQty(item))}>
                    ➖ Decrease
                  </button>
                  <button onClick={() => dispatch(removeFromCart(item))}>
                    🗑️ Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div>
            <h2>Total: ₹{total.toFixed(2)}</h2>
            <button>Proceed to Checkout</button>
          </div>
        </>
      )}
      <Footer/>
    </div>
  );
};

export default Cart;
