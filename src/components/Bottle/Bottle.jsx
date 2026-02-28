import React from "react";
import "./bottle.css";

const Bottle = ({ bottle, handleAddToCart }) => {
  const { name, img, price, stock } = bottle;
  //   console.log(bottle);
  return (
    <div className="card bottle">
      <img src={img} alt={name} />
      <h3>{name}</h3>
      <p>${price}</p>
      <p>{stock} Remaining</p>
      <button onClick={() => handleAddToCart(bottle)}>Buy Now</button>
    </div>
  );
};

export default Bottle;
