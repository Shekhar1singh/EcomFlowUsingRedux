import React from "react";
import AddToCart from "../AddToCart/AddToCart";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const handelHome = () => {
    navigate("/");
  };

  const handelProduct = () => {
    navigate("/");
  };

  const handelAbout = () => {
    navigate("/about");
  };

  const handelcontact = () => {
    navigate("/contact");
  };
  return (
    <div>
      <header className="navbar">
        <div className="logo">MyShop</div>
        <nav>
          <a onClick={handelHome}>Home</a>
          <a onClick={handelProduct}>Products</a>
          <a onClick={handelAbout}>About</a>
          <a onClick={handelcontact}>Contact</a>
        </nav>
        <AddToCart />
      </header>
    </div>
  );
};

export default Header;
