import React from "react";
import { Link } from "react-router-dom";

function SubNav(props) {
  return (
    <Link
      className="subNav btn shadow-sm mx-2 mb-2 d-inline-flex align-items-center"
      to={props.url}
    >
      <span className="material-symbols-outlined me-2">{props.icon}</span>
      <span>{props.title}</span>
    </Link>
  );
}

export default SubNav;
