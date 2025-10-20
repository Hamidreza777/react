import React from "react";
import style from "./Card.module.css";
function Card({ fname, model, color, price,image }) {
  return (
    <div className={style.container}>
      <h3>نام ماشین {fname}</h3>
      <h4>مدل ماشین {model}</h4>
      <h6>رنگ {color} </h6>
      <h5>قیمت {price}</h5>
      <img src={image} alt="" height="150px" />
    </div>
  );
}

export default Card;
