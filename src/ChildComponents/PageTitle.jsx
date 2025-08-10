import React from "react";

function PageTitle(props) {
  return (
    <div>
      <p className="text-brand fw-bold border-brand-bottom boder-bottom pb-2 ">
        {props.title}
      </p>
    </div>
  );
}

export default PageTitle;
