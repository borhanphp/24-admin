import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { apiRequest } from "./api";

export const useGetSales = () => {
  const { client } = useSelector((state) => state.client);

  const getAllSales = async () => {
    if (!client.clientloginToken) {
      throw new Error("Token is missing");
    }

    return apiRequest(
      "get",
      "/api/dashboard/range/sales",
      null,
      client.clientloginToken
    );
  };

  return getAllSales;
};
