import { useState } from "react";
import { toast } from "react-toastify";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useGetGallery, useDeleteImage } from "../../store/api/GalleryApi";

const ITEMS_PER_PAGE = 12; // how many images per page

function Gallery({ onEdit }) {
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  const queryClient = useQueryClient();
  const deleteImage = useDeleteImage();
  const getGallery = useGetGallery();

  const {
    data: Data,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["gallery"],
    queryFn: getGallery,
  });

  const mutation = useMutation({
    mutationFn: (filename) => deleteImage(filename),
    onSuccess: () => {
      setLoading(false);
      toast.success("Successfully Deleted!");
      queryClient.invalidateQueries(["gallery"]);
    },
    onError: (error) => {
      setLoading(false);
      toast.error(error?.message || "Something went wrong!");
      console.error("Delete Error:", error);
    },
  });

  const onDelete = (imageUrl) => {
    const filename = imageUrl.split("/").pop();

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this image?"
    );
    if (!confirmDelete) return;

    setLoading(true);

    try {
      setTimeout(() => {
        if (!filename) {
          setLoading(false);
          return alert("Filename not found!");
        }
        mutation.mutate(filename);
      }, 1000);
    } catch (err) {
      setLoading(false);
      toast.error(err?.message || "Unexpected error");
    }
  };

  if (isLoading) {
    return <div className="my-5 text-center fw-bold">Loading...</div>;
  }

  if (error) {
    return (
      <div className="my-5 text-center fw-bold text-danger">
        Error: {error.message}
      </div>
    );
  }

  const allImages = Data?.images || [];

  // Calculate pagination values
  const totalItems = allImages.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  const currentPage = Math.min(page, totalPages) || 1;

  // Calculate slice indexes
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;

  // Slice images to display on current page
  const paginatedImages = allImages.slice(startIndex, endIndex);

  // Pagination controls
  const canPrev = currentPage > 1;
  const canNext = currentPage < totalPages;

  return (
    <div className="container-fluid my-5">
      <div className="row g-3">
        {paginatedImages.map((imgUrl, index) => (
          <div
            className="col-4 col-sm-2 col-md-2 mb-3"
            key={startIndex + index}
          >
            <div className="card shadow-sm position-relative">
              <img
                src={imgUrl}
                alt={`Uploaded ${startIndex + index}`}
                className="card-img-top"
                style={{ height: "180px", objectFit: "cover" }}
              />
              <div className="card-body p-2">
                <button
                  className="btn btn-sm btn-primary me-2"
                  onClick={() => {
                    navigator.clipboard.writeText(imgUrl);
                    alert("Image URL copied to clipboard!");
                  }}
                  type="button"
                >
                  Copy URL
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => onDelete(imgUrl)}
                  disabled={loading}
                  type="button"
                >
                  {loading ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination controls */}
      <div className="d-flex justify-content-center gap-3 my-4">
        <button
          className="btn btn-outline-primary"
          onClick={() => setPage((old) => Math.max(old - 1, 1))}
          disabled={!canPrev}
        >
          Prev
        </button>

        <span className="align-self-center">
          Page {currentPage} of {totalPages}
        </span>

        <button
          className="btn btn-outline-primary"
          onClick={() => setPage((old) => Math.min(old + 1, totalPages))}
          disabled={!canNext}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Gallery;
