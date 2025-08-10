import React, { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import Table from "../../ChildComponents/Table";
import { MdEditDocument } from "react-icons/md";
import { MdOutlineAutoDelete } from "react-icons/md";
import { useUpdateNews } from "../../store/api/newsApi";
import { useGetNews } from "../../store/api/newsApi";
import { toast } from "react-toastify";

function RoleList({ onEdit }) {
  const [loading, setLoading] = useState(false);
  const [deletId, saetDeletId] = useState(null);
  const updateNews = useUpdateNews(deletId);
  const getNews = useGetNews();
  const {
    data: newsData,
    isLoading: isNewsLoading,
    error: newsError,
    refetch,
  } = useQuery({ queryKey: "news", queryFn: getNews });

  // delete

  const mutation = useMutation({
    mutationFn: (data) => {
      return updateNews(data);
    },
    onSuccess: (data) => {
      setLoading(false);
      toast.success("Successfully Deleted!");
      refetch();
    },
    onError: (error) => {
      toast.error(error.message || "Something went wrong!");
      setLoading(false);
    },
  });

  const onSubmit = (id) => {
    saetDeletId(id);
    alert("Are you sure you want to delete this news?");
    setLoading(true);
    try {
      const data = new FormData();
      data.append("status", "deleted");

      setTimeout(() => {
        if (deletId === null) {
          return alert("Id not get");
        }
        mutation.mutate(data);
      }, 1000);
    } catch (error) {
      setLoading(false);
      console.error("Caught error in handleSubmit:", error.message);
      toast.error(error.message);
    }
  };

  const data = newsData?.news
    ?.map((news, index) => ({
      index: index + 1,
      title: news?.title,
      category: news?.categoryList?.map((cat) => cat.name).join(", ") || "",
      createdAt: new Date(news?.createdAt).toLocaleString("en-US", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
      actionButton: (
        <>
          {loading ? (
            <button className="btn  mx-1">Loading...</button>
          ) : (
            <>
              <button
                onClick={() => onEdit(news)}
                className="btn text-success mx-1"
              >
                <MdEditDocument />
              </button>
              <button
                onClick={() => onSubmit(news._id)}
                className="btn text-danger mx-1"
              >
                <MdOutlineAutoDelete />
              </button>
            </>
          )}
        </>
      ),
    }))
    .reverse();

  const columns = [
    {
      header: "SL#",
      accessor: "index",
    },
    {
      header: "Title",
      accessor: "title",
    },
    {
      header: "Category",
      accessor: "category",
    },
    {
      header: "Create",
      accessor: "createdAt",
    },
    {
      header: "Actions",
      accessor: "actionButton",
    },
  ];
  return (
    <div>
      <Table columns={columns} data={data} />
    </div>
  );
}

export default RoleList;
