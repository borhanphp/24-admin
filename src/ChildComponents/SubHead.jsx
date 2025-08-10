import React from "react";

function SubHead(props) {
  return (
    <div className={`${props.class}`}>
      <p className={`sub-heading text-nowrap  ${props.textClass}`}>
        {props.title}
      </p>
    </div>
  );
}

export default SubHead;
