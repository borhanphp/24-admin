import React from "react";

const TopProductsCard = ({ title = "Top product", products = [] }) => {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: "400px",
        background: "#fff",
        borderRadius: "16px",
        padding: "1rem",
        boxShadow: "0 0 10px rgba(0,0,0,0.05)",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{ fontSize: "16px", fontWeight: "600", marginBottom: "1rem" }}
      >
        {title}
      </div>

      <div
        style={{
          display: "flex",
          fontWeight: "bold",
          marginBottom: "0.5rem",
          fontSize: "14px",
        }}
      >
        <div style={{ flex: 2 }}>News</div>
        <div style={{ flex: 1 }}>Review</div>
        <div style={{ flex: 1 }}>Views</div>
      </div>

      {products.map((product, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "0.75rem",
            fontSize: "14px",
          }}
        >
          <div
            style={{
              flex: 2,
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "4px",
                objectFit: "cover",
              }}
            />
            <span
              style={{
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                maxWidth: "140px",
              }}
              title={product.name}
            >
              {product.name}
            </span>
          </div>
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            <span style={{ color: "#f5a623" }}>★</span>
            <span>{product.review}</span>
          </div>
          <div style={{ flex: 1 }}>{product.sold}</div>
        </div>
      ))}
    </div>
  );
};

export default TopProductsCard;
