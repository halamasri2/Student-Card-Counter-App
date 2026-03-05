import React, { useState } from "react";
import Counter from "./Counter";

function Card({ name }) {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  return (
    <div className="card text-center p-3" style={{ width: "300px", margin: "auto" }}>
      <h3>{name}</h3>
      <p>Count: {count}</p>

      <Counter onIncrement={handleIncrement} />
    </div>
  );
}

function StudentCard() {
  return (
    <div id="studentCarousel" className="carousel slide" data-ride="carousel">

      <div className="carousel-inner">

        <div className="carousel-item active">
          <Card name="Hala" />
        </div>

        <div className="carousel-item">
          <Card name="Jana" />
        </div>

        <div className="carousel-item">
          <Card name="Raghad" />
        </div>

      </div>

      <a
        className="carousel-control-prev"
        href="#studentCarousel"
        role="button"
        data-slide="prev"
      >
        <span className="carousel-control-prev-icon" />
      </a>

      <a
        className="carousel-control-next"
        href="#studentCarousel"
        role="button"
        data-slide="next"
      >
        <span className="carousel-control-next-icon" />
      </a>

    </div>
  );
}

export default StudentCard;