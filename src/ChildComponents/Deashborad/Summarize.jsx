import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip
);

const Summarize = ({
  title = "Total Sales",
  value = "0",
  percentage = "0%",
  icon: Icon,
  iconColor = "#28c76f",
  iconBg = "#e1f7e9",
  trendUpIcon: TrendIcon,
  trendColor = "#28c76f",
  chartData = [],
}) => {
  const chartConfig = {
    labels: Array(chartData.length).fill(""),
    datasets: [
      {
        data: chartData,
        borderColor: iconColor,
        backgroundColor: `${iconColor}33`, // e.g., #28c76f33 = rgba(40, 199, 111, 0.2)
        fill: "start",
        tension: 0.4,
        pointRadius: 0,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: { display: false },
      y: { display: false },
    },
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false },
    },
  };

  return (
    <div
      className="shadow-sm rounded-3 p-3"
      style={{
        background: "#ffffff",
        width: "100%",
        maxWidth: "320px",
        minWidth: "250px",
      }}
    >
      <div className="d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-2">
          <div
            style={{
              background: iconBg,
              borderRadius: "12px",
              padding: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {Icon && <Icon color={iconColor} size={24} />}
          </div>
          <div>
            <div style={{ color: "#6e6b7b", fontSize: "0.85rem" }}>{title}</div>
            <div
              style={{ fontSize: "1.5rem", fontWeight: "600", color: "#000" }}
            >
              {value}
            </div>
          </div>
        </div>
        <div
          className="d-flex align-items-center gap-1"
          style={{ color: trendColor }}
        >
          {TrendIcon && <TrendIcon size={16} />}
          <span style={{ fontWeight: "600", fontSize: "0.9rem" }}>
            {percentage}
          </span>
        </div>
      </div>
      <div style={{ height: "40px", marginTop: "10px" }}>
        <Line data={chartConfig} options={chartOptions} />
      </div>
    </div>
  );
};

export default Summarize;
