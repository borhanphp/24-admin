import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const DonutChartCard = ({
  title = "Chart Title",
  total = "$0",
  date = "",
  change = "+0%",
  period = "Week",
  data = [],
  labels = [],
  colors = [],
  legends = [],
}) => {
  const chartData = {
    labels,
    datasets: [
      {
        data,
        backgroundColor: colors,
        borderWidth: 0,
      },
    ],
  };

  const options = {
    cutout: "70%",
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
        maxWidth: "340px",
        background: "#fff",
        borderRadius: "16px",
        padding: "1rem",
        boxShadow: "0 0 10px rgba(0,0,0,0.05)",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: "14px",
        }}
      >
        <div>
          <strong>{title}</strong>
          <div
            style={{ color: "#777", fontSize: "12px" }}
          >{`Total ${date}`}</div>
        </div>
        <div style={{ fontSize: "12px", color: "#777" }}>{period} ▼</div>
      </div>

      <div
        style={{ marginTop: "0.5rem", fontSize: "24px", fontWeight: "bold" }}
      >
        {total}
        <span style={{ fontSize: "12px", marginLeft: "8px", color: "#28a745" }}>
          ▲ {change}
        </span>
      </div>

      <div style={{ width: "100%", height: "200px", margin: "1rem 0" }}>
        <Doughnut data={chartData} options={options} />
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {legends.map((legend, index) => (
          <div
            key={index}
            style={{ display: "flex", alignItems: "center", fontSize: "12px" }}
          >
            <span
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                backgroundColor: colors[index],
                display: "inline-block",
                marginRight: "6px",
              }}
            />
            {legend}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DonutChartCard;
