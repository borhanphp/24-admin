import React from "react";

function Pakage(props) {
  const pointsArray =
    typeof props.point === "string"
      ? props.point.split(",").map((item) => ({ title: item.trim() }))
      : props.point;

  return (
    <div
      onClick={props.onClick}
      className={`rounded shadow p-3 bg-white pakage cursor ${props.class}`}
    >
      <p>{props.pakage}</p>
      <p>
        $ {props.amount}
        <span>/mo</span>
      </p>
      <ul>
        {pointsArray.map((e, index) => (
          <li key={index}>{e.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default Pakage;
