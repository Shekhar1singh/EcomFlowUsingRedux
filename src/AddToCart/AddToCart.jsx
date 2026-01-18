import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const AddToCart = () => {
  const navigate = useNavigate();
  // for cart count for product .....
  // const selector = useSelector((state) => state.data.cartCount);
  // console.log(selector);

  // cart count on clicking add to card button using api

  const cartSelector = useSelector((state) => state.dataApi.items);
  // console.log(cartSelector);

  const handelCart = () => {
    navigate("/cart");
  };

  return (
    <>
      <div className="cart" onClick={handelCart}>
        🛒
        <span className="badge">
          {cartSelector.length > 0 ? cartSelector.length : 0}
        </span>
      </div>
    </>
  );
};

export default AddToCart;
