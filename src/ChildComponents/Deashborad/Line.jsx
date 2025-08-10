import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Filler,
  Legend,
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Filler,
  Legend
);

const ReusableLineChart = ({
  title = "Chart Title",
  labels = [],
  dataPoints = [],
  color = "#007bff",
}) => {
  const data = {
    labels,
    datasets: [
      {
        label: title,
        data: dataPoints,
        fill: true,
        borderColor: color,
        backgroundColor: color.replace("rgb", "rgba").replace(")", ", 0.1)"),
        tension: 0.4,
        pointRadius: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    layout: {
      padding: {
        bottom: 20,
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: "#444",
          padding: 10,
        },
      },
      y: {
        grid: {
          display: true,
        },
        ticks: {
          display: false,
        },
      },
    },
  };

  return (
    <div
      style={{
        width: "100%",
        height: "300px",
        padding: "1rem",
        backgroundColor: "#fff",
        borderRadius: "12px",
        boxShadow: "0 0 10px rgba(0,0,0,0.05)",
        boxSizing: "border-box",
      }}
    >
      <h3 style={{ marginBottom: "1rem", fontSize: "1.2rem" }}>{title}</h3>
      <div style={{ height: "220px" }}>
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default ReusableLineChart;
