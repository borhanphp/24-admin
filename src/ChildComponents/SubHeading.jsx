import React from "react";
import { Link } from "react-router-dom";

function SubHeading(props) {
  return (
    <div className={`cursor ${props.class}`} onClick={props.click}>
      <Link
        className={`sub-heading text-nowrap   ${props.textClass}`}
        to={props.to}
      >
        {props.title}
      </Link>
    </div>
  );
}

export default SubHeading;
