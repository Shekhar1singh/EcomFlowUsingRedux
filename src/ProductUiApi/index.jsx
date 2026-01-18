import React, { useEffect, useState } from "react";
import { endpoint } from "../Api/endPoint";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { dataApiAction } from "../redux/data";

const ProductDataApi = () => {
  const [productApiData, setProductApiData] = useState([]);
  const getProductData = () => {
    const request = {
      url: endpoint.get_Home,
      method: "GET",
    };
    axios(request)
      .then((res) => {
        setProductApiData(res.data.products);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    getProductData();
  }, []);

  const dispatch = useDispatch();

  const onAddtoCart = (item) => {
    dispatch(dataApiAction.addApiItem(item));
  };

  const onRemoveCart = (item) => {
    dispatch(dataApiAction.removeApiItem(item));
  };

  const cartSelector = useSelector((state) => state.dataApi.items);
  // console.log(cartSelector);

  return (
    <>
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr 1fr",
          gap: "20px",
          margin: "20px",
          padding: "20px",
        }}
      >
        {productApiData.length > 0 &&
          productApiData.map((item, index) => {
            return (
              <div className="card" key={index}>
                <div className="card__image">
                  <img src={item.thumbnail} alt="Essence Mascara" />
                </div>

                <div className="card__content">
                  <h3 className="card__title">{item.title}</h3>
                  <p className="card__brand">{item.brand}</p>

                  <div className="card__meta">
                    <span className="card__price">{item.price}</span>
                    <span className="card__rating">⭐ {item.rating}</span>
                  </div>

                  {cartSelector.find((findItem) => findItem.id == item.id) ? (
                    <button
                      className="card__button btm-remove"
                      onClick={() => onRemoveCart(item)}
                    >
                      Remove from cart
                    </button>
                  ) : (
                    <button
                      className="card__button"
                      onClick={() => onAddtoCart(item)}
                    >
                      Add To Cart
                    </button>
                  )}
                </div>
              </div>
            );
          })}
      </section>
    </>
  );
};

export default ProductDataApi;
