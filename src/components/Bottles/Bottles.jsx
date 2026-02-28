import React, { use, useState } from "react";
import Bottle from "../Bottle/Bottle";
import "./bottles.css";

const Bottles = ({ bottlesPromise }) => {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (bottle) => {
    // console.log("Bottle added to the cart", bottle);
    const newCart = [...cart, bottle];
    setCart(newCart);
  };

  const bottles = use(bottlesPromise);
  //   console.log(bottles);

  return (
    <div>
      <h3>Bottles: {bottles.length}</h3>
      <p>Added to Cart:{cart.length}</p>
      <div className="bottle-container">
        {bottles.map((bottle) => (
          <Bottle
            key={bottle.id}
            handleAddToCart={handleAddToCart}
            bottle={bottle}
          ></Bottle>
        ))}
      </div>
    </div>
  );
};

export default Bottles;
