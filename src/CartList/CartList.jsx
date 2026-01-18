import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { dataApiAction } from "../redux/data";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const CartList = () => {
  const cartSelector = useSelector((state) => state.dataApi.items);
  const navigate = useNavigate();
  const [cartItem, setCartitem] = useState(cartSelector);
  const dispatch = useDispatch();

  const totalPrice =
    cartItem.length > 0
      ? cartItem.reduce(
          (prevVal, nextVal) =>
            nextVal.quantity
              ? prevVal + nextVal.price * nextVal.quantity
              : prevVal + nextVal.price,
          0,
        )
      : 0;

  const formattedTotal = Number(totalPrice.toFixed(2));

  const manageQuantity = (id, value) => {
    let quantity = parseInt(value) > 1 ? parseInt(value) : 1;

    const cartTempItem = cartSelector.map((item) => {
      return item.id == id ? { ...item, quantity } : item;
    });

    setCartitem(cartTempItem);
  };

  const handelRemoveButt = (item) => {
    dispatch(dataApiAction.removeApiItem(item));
  };

  useEffect(() => {
    setCartitem(cartSelector);
  }, [cartSelector]);

  const handelplaceOrderButt = () => {
    localStorage.clear();
    dispatch(dataApiAction.clearAllApiItem());
    navigate("/");
    toast.success("Order Placed");
  };

  return (
    <>
      <div className="cart-wrappersss">
        <div className="cart-topss">
          <h2>Your Cart</h2>
          <span className="cart-countsss">{cartSelector.length} Items</span>
        </div>

        {cartItem.length > 0
          ? cartItem.map((item, index) => {
              return (
                <div className="cart-rowsss" key={index}>
                  <img src={item.thumbnail} />
                  <div className="cart-detailssss">
                    <h4>{item.title}</h4>
                    <p>{item.brand}</p>
                  </div>
                  <div className="input-group">
                    <input
                      onChange={(event) =>
                        manageQuantity(item.id, event.target.value)
                      }
                      type="number"
                      value={item.quantity ? item.quantity : 1}
                    />
                  </div>
                  <span className="cart-pricess">
                    $
                    {(item.quantity
                      ? item.price * item.quantity
                      : item.price
                    ).toFixed(2)}
                  </span>
                  <button
                    className="cart-removess"
                    onClick={() => handelRemoveButt(item)}
                  >
                    Remove
                  </button>
                </div>
              );
            })
          : null}

        <div className="cart-summarysss">
          <span>Total: </span>
          <strong> ${formattedTotal}</strong>
        </div>

        <button className="cart-removess" onClick={handelplaceOrderButt}>
          Place Order
        </button>
      </div>
    </>
  );
};

export default CartList;
