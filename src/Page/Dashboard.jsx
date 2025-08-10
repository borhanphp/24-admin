import React, { useState } from "react";
import { BiShoppingBag, BiTrendingUp } from "react-icons/bi";
import { useMutation, useQuery } from "@tanstack/react-query";

import PageTitle from "../ChildComponents/PageTitle";
import Summarize from "../ChildComponents/Deashborad/Summarize";
import ReusableLineChart from "../ChildComponents/Deashborad/Line";
import DonutChartCard from "../ChildComponents/Deashborad/DonutChartCard";
import HalfDoughnutChartCard from "../ChildComponents/Deashborad/HalfDoughnutChartCard";
import TopProductsCard from "../ChildComponents/Deashborad/TopProductsCard";

import { useGetSales } from "../store/api/dashboard";

function Dashboard() {
  const [dataRage, setDataRange] = useState("1D");

  const handleDataRange = (range) => {
    setDataRange(range);
  };

  // get
  // const getAllSales = useGetSales();
  // get end

  // userquary
  // const {
  //   data: salesData,
  //   isLoading: issalesLoading,
  //   error: salesError,
  // } = useQuery({ queryKey: "sales-dashboard", queryFn: getAllSales });

  // console.log("salesData", salesData);

  const labels = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const dataPoints = [70, 90, 60, 80, 85, 75, 70, 80, 100, 90, 75, 10];

  const sampleProducts = [
    {
      name: "Prodotti per il tuo cane",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKhJ9vY-WJviH34cgDfbG2Hn_cBf0t5BBmaWrmH--NzBO3pjGP6hjV7pb8s958ug9K7p6iR-3vz6nlw7c4i5ZdMw",
      review: 4.7,
      sold: 120,
    },
    {
      name: "Wholesome Pride...",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKhJ9vY-WJviH34cgDfbG2Hn_cBf0t5BBmaWrmH--NzBO3pjGP6hjV7pb8s958ug9K7p6iR-3vz6nlw7c4i5ZdMw",
      review: 4.7,
      sold: 120,
    },
    {
      name: "Beneful Baked Delights...",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKhJ9vY-WJviH34cgDfbG2Hn_cBf0t5BBmaWrmH--NzBO3pjGP6hjV7pb8s958ug9K7p6iR-3vz6nlw7c4i5ZdMw",
      review: 4.7,
      sold: 120,
    },
    {
      name: "Taste of the Wild...",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKhJ9vY-WJviH34cgDfbG2Hn_cBf0t5BBmaWrmH--NzBO3pjGP6hjV7pb8s958ug9K7p6iR-3vz6nlw7c4i5ZdMw",
      review: 4.7,
      sold: 120,
    },
    {
      name: "Canagan - Britain's...",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKhJ9vY-WJviH34cgDfbG2Hn_cBf0t5BBmaWrmH--NzBO3pjGP6hjV7pb8s958ug9K7p6iR-3vz6nlw7c4i5ZdMw",
      review: 4.7,
      sold: 120,
    },
  ];
  const topNewsArticles = [
    {
      title: "Election Results 2025: A Surprising Turn",
      image: "https://images.unsplash.com/photo-1581090700227-1e8d7ed1f7df",
      views: 12000,
      category: "Politics",
    },
    {
      title: "Tech Giants Announce AI Collaboration",
      image: "https://images.unsplash.com/photo-1554224154-22dec7ec8818",
      views: 10250,
      category: "Technology",
    },
    {
      title: "Bangladesh Wins Asia Cup Final",
      image: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d",
      views: 9800,
      category: "Sports",
    },
    {
      title: "How to Save on Grocery Bills in 2025",
      image: "https://images.unsplash.com/photo-1549921296-3a6b5c17c1a3",
      views: 8700,
      category: "Lifestyle",
    },
    {
      title: "Top 10 Travel Destinations This Summer",
      image: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0",
      views: 8300,
      category: "Travel",
    },
  ];

  return (
    <div className="container-fluid mt-4 mb-5">
      <div className="row mb-3">
        <div className="col-sm-12 col-md-6">
          <PageTitle title="Dashborad" />
        </div>
        <div className="col-sm-12 col-md-6 justify-content-end d-flex">
          <div
            class="btn-group btn-group-sm"
            role="group"
            aria-label="Basic outlined example"
          >
            <button
              onClick={() => handleDataRange("1D")}
              type="button"
              class={`btn btn-dashborad ${dataRage === "1D" && "btn-active"}`}
            >
              Today
            </button>
            <button
              onClick={() => handleDataRange("7D")}
              type="button"
              class={`btn btn-dashborad ${dataRage === "7D" && "btn-active"}`}
            >
              7 Days
            </button>
            <button
              onClick={() => handleDataRange("15D")}
              type="button"
              class={`btn btn-dashborad ${dataRage === "15D" && "btn-active"}`}
            >
              15 Days
            </button>
            <button
              onClick={() => handleDataRange("30D")}
              type="button"
              class={`btn btn-dashborad ${dataRage === "30D" && "btn-active"}`}
            >
              30 Days
            </button>
            <button
              onClick={() => handleDataRange("1Y")}
              type="button"
              class={`btn btn-dashborad ${dataRage === "1Y" && "btn-active"}`}
            >
              1 Year
            </button>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-6 col-sm-4 col-md-2 col-lg-2 col-xl-2 mb-3">
          <Summarize
            title="Total Post"
            // value={(() => {
            //   switch (dataRage) {
            //     case "1D":
            //       return salesData?.today?.totalSales[1];
            //     case "7D":
            //       return salesData?.sevenDays?.totalSales;
            //     case "15D":
            //       return salesData?.fifteenDays?.totalSales;
            //     case "30D":
            //       return salesData?.thirtyDays?.totalSales;
            //     case "1Y":
            //       return salesData?.oneYear?.totalSales;
            //     default:
            //       return salesData?.today?.totalSales[1];
            //   }
            // })()}
            // percentage={(() => {
            //   switch (dataRage) {
            //     case "1D":
            //       return salesData?.today?.percentageChange;
            //     case "7D":
            //       return salesData?.sevenDays?.percentageChange;
            //     case "15D":
            //       return salesData?.fifteenDays?.percentageChange;
            //     case "30D":
            //       return salesData?.thirtyDays?.percentageChange;
            //     case "1Y":
            //       return salesData?.oneYear?.percentageChange;
            //     default:
            //       return salesData?.today?.totalSales[1];
            //   }
            // })()}
            icon={BiShoppingBag}
            iconColor="#4CAF50"
            iconBg="#e1f7e9"
            trendUpIcon={BiTrendingUp}
            trendColor="#4CAF50"
            // chartData={[20, 25, 22, 28, 27, 30, 40]}
            // chartData={(() => {
            //   switch (dataRage) {
            //     case "1D":
            //       return salesData?.today?.totalSales;
            //     case "7D":
            //       return salesData?.sevenDays?.dailySales;
            //     case "15D":
            //       return salesData?.fifteenDays?.dailySales;
            //     case "30D":
            //       return salesData?.thirtyDays?.dailySales;
            //     case "1Y":
            //       return salesData?.oneYear?.dailySales;
            //     default:
            //       return salesData?.today?.totalSales[1];
            //   }
            // })()}
            chartData={[20, 25, 22, 28, 27, 30, 40]}
          />
        </div>
        <div className="col-6 col-sm-4 col-md-2 col-lg-2 col-xl-2 mb-3">
          <Summarize
            title="Total Visitors"
            value="0"
            percentage="0"
            icon={BiShoppingBag}
            iconColor="#FF7043"
            iconBg="#e1f7e9"
            trendUpIcon={BiTrendingUp}
            trendColor="#FF7043"
            chartData={[20, 25, 22, 28, 27, 30, 40]}
          />
        </div>
        <div className="col-6 col-sm-4 col-md-2 col-lg-2 col-xl-2 mb-3">
          <Summarize
            title="Total Reporter "
            value="34,945"
            percentage="1.56%"
            icon={BiShoppingBag}
            iconColor="#90A4AE"
            iconBg="#e1f7e9"
            trendUpIcon={BiTrendingUp}
            trendColor="#90A4AE"
            chartData={[20, 25, 22, 28, 27, 30, 40]}
          />
        </div>
        <div className="col-6 col-sm-4 col-md-2 col-lg-2 col-xl-2 mb-3">
          <Summarize
            title="Total Category "
            value="34,945"
            percentage="1.56%"
            icon={BiShoppingBag}
            iconColor="#42A5F5"
            iconBg="#e1f7e9"
            trendUpIcon={BiTrendingUp}
            trendColor="#42A5F5"
            chartData={[20, 25, 22, 28, 27, 30, 40]}
          />
        </div>
        <div className="col-6 col-sm-4 col-md-2 col-lg-2 col-xl-2 mb-3">
          <Summarize
            title="Total User"
            value="34,945"
            percentage="1.56%"
            icon={BiShoppingBag}
            iconColor="#4CAF50"
            iconBg="#e1f7e9"
            trendUpIcon={BiTrendingUp}
            trendColor="#4CAF50"
            chartData={[20, 25, 22, 28, 27, 30, 40]}
          />
        </div>
        <div className="col-6 col-sm-4 col-md-2 col-lg-2 col-xl-2 mb-3">
          <Summarize
            title="Advertisement "
            value="34,945"
            percentage="1.56%"
            icon={BiShoppingBag}
            iconColor="#FF7043"
            iconBg="#e1f7e9"
            trendUpIcon={BiTrendingUp}
            trendColor="#FF7043"
            chartData={[20, 25, 22, 28, 27, 30, 40]}
          />
        </div>
      </div>
      <div className="row">
        <div className="row">
          <div className="col-sm-12 col-md-3 mb-3">
            <DonutChartCard
              title="Post by category"
              total="37,802"
              date="Mar 20, 2023"
              change="0.56%"
              period="Week"
              labels={[
                "National News",
                "World News",
                "Politics",
                "Business ",
                "Technology",
                "Science",
              ]}
              data={[25, 30, 10, 10, 15, 10]}
              colors={[
                "#00C49F",
                "#007BFF",
                "#9C27B0",
                "#FFA500",
                "#FFEB3B",
                "#B0E0E6",
              ]}
              legends={[
                "National News",
                "World News",
                "Politics",
                "Business ",
                "Technology",
                "Science",
              ]}
            />
          </div>
          <div className="col-sm-12 col-md-3  mb-3">
            <HalfDoughnutChartCard
              title="Content Overview"
              chartData={[65.5, 20.2, 14.3]}
              chartLabels={["Articles", "Videos", "Podcasts"]}
              chartColors={["#007bff", "#00c49f", "#ffbb28"]}
              revenue={{
                label: "Total Views",
                amount: "1,280,000",
                change: "+3.2%",
              }}
              profit={{
                label: "Active Users",
                amount: "82,430",
                change: "+1.8%",
              }}
            />
          </div>
          <div className="col-sm-12 col-md-3  mb-3">
            <TopProductsCard products={topNewsArticles} />
          </div>
          <div className="col-sm-12 col-md-3  mb-3">
            <HalfDoughnutChartCard
              title="News Performance"
              chartData={[62.5, 25.3, 12.2]}
              chartLabels={["Total Views", "Unique Visitors", "Comments"]}
              chartColors={["#4e73df", "#1cc88a", "#f6c23e"]}
              revenue={{
                label: "Total Views",
                amount: "128,560",
                change: "+4.2%",
              }}
              profit={{
                label: "Unique Visitors",
                amount: "85,320",
                change: "+2.7%",
              }}
            />
          </div>
          <div className="col-sm-12 col-md-4  mb-3">
            <ReusableLineChart
              title="Daily Article Views"
              labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
              dataPoints={[1023, 1450, 1280, 1720, 1600, 1905, 2020]}
              color="rgb(40, 167, 69)" // green tone for positive growth
            />
          </div>
          <div className="col-sm-12 col-md-4  mb-3">
            <ReusableLineChart
              title="New User Signups"
              labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
              dataPoints={[12, 18, 14, 22, 19, 25, 30]}
              color="rgb(220, 53, 69)" // red tone for boldness
            />
          </div>
          <div className="col-sm-12 col-md-4  mb-3">
            <ReusableLineChart
              title="Daily Article Reads"
              labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
              dataPoints={[1500, 1800, 1700, 2200, 2100, 2600, 3000]}
              color="rgb(0, 123, 255)" // Blue for visibility
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
