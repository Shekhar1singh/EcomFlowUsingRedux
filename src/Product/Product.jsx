import React from "react";
import wirelessImg from "../assets/Zeb-Duke-pic-1.webp";
import { useDispatch } from "react-redux";
import { addAction } from "../redux/slice";

const Product = () => {
  const dispatch = useDispatch();
  const handelAddToCartButton = () => {
    dispatch(addAction.addCart(1));
    // console.log("clicked");
  };

  const handelRemoveToCartButton = () => {
    dispatch(addAction.removeCart(1));
  };

  const handelClearCartButton = () => {};
  return (
    <>
      <section className="container">
        <div className="product-card">
          <div className="product-image">
            <img src={wirelessImg} alt="Wireless Headphones" />
          </div>

          <div className="product-info">
            <h2>Wireless Headphones</h2>
            <p className="price">$129.99</p>
            <p className="description">
              Experience high-quality sound with these wireless headphones.
              Featuring noise cancellation, long-lasting battery life, and a
              sleek modern design for everyday use.
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
              }}
            >
              <button className="btn" onClick={handelAddToCartButton}>
                Add to Cart
              </button>
              <button
                className="btn"
                style={{ backgroundColor: "red" }}
                onClick={handelRemoveToCartButton}
              >
                Remove to Cart
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Product;
