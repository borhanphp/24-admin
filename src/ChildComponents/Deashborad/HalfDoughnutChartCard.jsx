import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const HalfDoughnutChartCard = ({
  title = "Earnings",
  chartData = [],
  chartLabels = [],
  chartColors = [],
  revenue = { label: "Revenue", amount: "$0", change: "0%" },
  profit = { label: "Profit", amount: "$0", change: "0%" },
}) => {
  const data = {
    labels: chartLabels,
    datasets: [
      {
        data: chartData,
        backgroundColor: chartColors,
        borderWidth: 0,
        cutout: "70%",
      },
    ],
  };

  const options = {
    rotation: -90,
    circumference: 180,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
      },
    },
  };

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "360px",
        padding: "1rem",
        borderRadius: "16px",
        backgroundColor: "#fff",
        boxShadow: "0 0 10px rgba(0,0,0,0.05)",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ fontSize: "16px", fontWeight: 600 }}>{title}</div>

      <div style={{ marginTop: "1rem", height: "200px" }}>
        <Doughnut data={data} options={options} />
      </div>

      <div style={{ marginTop: "1rem", fontSize: "14px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "0.75rem",
          }}
        >
          <span
            style={{
              width: "8px",
              height: "8px",
              backgroundColor: chartColors[0],
              borderRadius: "50%",
              marginRight: "8px",
            }}
          />
          <span style={{ color: "#888", marginRight: "auto" }}>
            {revenue.label}
          </span>
          <strong style={{ marginRight: "8px" }}>{revenue.amount}</strong>
          <span style={{ color: "#28a745", fontSize: "12px" }}>
            ▲ {revenue.change}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center" }}>
          <span
            style={{
              width: "8px",
              height: "8px",
              backgroundColor: chartColors[1] || "#ccc",
              borderRadius: "50%",
              marginRight: "8px",
              opacity: 0.5,
            }}
          />
          <span style={{ color: "#888", marginRight: "auto" }}>
            {profit.label}
          </span>
          <strong style={{ marginRight: "8px" }}>{profit.amount}</strong>
          <span style={{ color: "#28a745", fontSize: "12px" }}>
            ▲ {profit.change}
          </span>
        </div>
      </div>
    </div>
  );
};

export default HalfDoughnutChartCard;
