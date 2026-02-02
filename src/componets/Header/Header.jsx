import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../features/auth/authSlice";
import logo from "../../assets/logo.jpg";
import style from "../Header/Header.module.css";
const Header = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const authState = useSelector((state) => state.auth.isAuthenticated);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleLogo = () => {
    navigate("/");
  };
  const handleCart = () => {
    navigate("/cart");
  };
  const handleLogout = () => {
    navigate("/");
    dispatch(logout());
  };

  return (
    <div>
      <div className={style.headerWarpper}>
        <img
          src={logo}
          alt="logo"
          onClick={handleLogo}
          className={style.imgWrapper}
        />
        <button onClick={handleCart} className={style.cartWrapper}>CART🛒: {cartItems.length} </button>
        {authState ? (
          <button onClick={handleLogout} className={style.logoutWrapper}>Logout</button>
        ) : (
          <button onClick={() => navigate("/login")} className={style.loginWrapper} >Login</button>
        )}
      </div>
    </div>
  );
};

export default Header;
