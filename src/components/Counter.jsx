import React from "react";

function Counter({ onIncrement }) {
  return (
    <button className="btn btn-primary mt-2" onClick={onIncrement}>
      Increase
    </button>
  );
}

export default Counter;