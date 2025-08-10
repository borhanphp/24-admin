import React from "react";

const CompanyTitle = ({ titles }) => {
  // Predefined colors array
  const colors = ["#FF5733", "#FFC300", "#C70039", "#900C3F"];
  const getUniqueColor = () => {
    if (colors.length === 0) return "#000";
    const randomIndex = Math.floor(Math.random() * colors.length);
    return colors.splice(randomIndex, 1)[0];
  };

  return (
    <div className="company-title mt-4">
      <p>User Status</p>
      {titles.map((title, index) => (
        <span
          key={index}
          style={{
            fontSize: "13px",
            backgroundColor: getUniqueColor(),
            color: "#fff",
            padding: "5px 10px",
            borderRadius: "5px",
            marginRight: "5px",
          }}
          className="me-2"
        >
          {title}
        </span>
      ))}
    </div>
  );
};

export default CompanyTitle;
