import React, { useEffect, useState } from "react";

// Table Component
function Table({ columns, data, keyField = "id", searchValue = "" }) {
  const [searchTerm, setSearchTerm] = useState(searchValue);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage] = useState(15);
  const [inputPage, setInputPage] = useState("");

  // Filtered data based on search term
  const filteredData = (data || []).filter((row) =>
    columns.some((column) =>
      String(row[column.accessor] || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    )
  );
  useEffect(() => {
    setSearchTerm(searchValue);
  }, [searchValue]);

  // Pagination
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = filteredData.slice(indexOfFirstRow, indexOfLastRow);

  const totalPages = Math.ceil(filteredData.length / rowsPerPage);

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
      setInputPage("");
    }
  };

  const handlePageInputChange = (e) => {
    setInputPage(e.target.value);
  };

  const handlePageInputSubmit = (e) => {
    if (e.key === "Enter") {
      const pageNumber = Number(inputPage);
      if (!isNaN(pageNumber) && pageNumber >= 1 && pageNumber <= totalPages) {
        handlePageChange(pageNumber);
      } else {
        setInputPage("");
      }
    }
  };

  return (
    <div className="rounded shadow p-3">
      <div className="row mb-3">
        <div className="col d-flex align-items-center">
          <p className="table-data mb-0">
            Total Records: {filteredData.length}
          </p>
        </div>
        <div className="col d-flex justify-content-end">
          <input
            type="text"
            className="form-control form-control-sm shadow"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      <div style={{ overflowX: "auto" }}>
        <table className="table table-sm table-striped table-hover">
          <thead className="table-primary">
            <tr>
              {columns?.map((column, index) => (
                <th className="text-nowrap px-3" key={index}>
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {currentRows?.length > 0 ? (
              currentRows?.map((row) => (
                <tr key={row[keyField]}>
                  {columns?.map((column, index) => (
                    <td className="text-nowrap px-3" key={index}>
                      {column.Cell
                        ? column.Cell({ value: row[column.accessor] })
                        : row[column.accessor]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr className="text-center table-data">
                <td colSpan={columns?.length} className="p-5">
                  No Data Available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="d-flex justify-content-between align-items-center mt-3">
        <nav aria-label="Page navigation example">
          <ul className="pagination">
            <li
              className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
              onClick={() => handlePageChange(currentPage - 1)}
            >
              <button className="page-link">Previous</button>
            </li>
            {currentPage > 3 && (
              <>
                <li className="page-item" onClick={() => handlePageChange(1)}>
                  <button className="page-link">1</button>
                </li>
                {currentPage > 4 && (
                  <li className="page-item disabled">
                    <span className="page-link">...</span>
                  </li>
                )}
              </>
            )}
            {Array.from({ length: Math.min(5, totalPages) }, (_, index) => {
              const page = currentPage - 2 + index;
              if (page > 0 && page <= totalPages) {
                return (
                  <li
                    key={page}
                    className={`page-item ${
                      currentPage === page ? "active" : ""
                    }`}
                    onClick={() => handlePageChange(page)}
                  >
                    <button className="page-link">{page}</button>
                  </li>
                );
              }
              return null;
            })}
            {currentPage < totalPages - 2 && (
              <>
                {currentPage < totalPages - 3 && (
                  <li className="page-item disabled">
                    <span className="page-link">...</span>
                  </li>
                )}
                <li
                  className="page-item"
                  onClick={() => handlePageChange(totalPages)}
                >
                  <button className="page-link">{totalPages}</button>
                </li>
              </>
            )}
            <li
              className={`page-item ${
                currentPage === totalPages ? "disabled" : ""
              }`}
              onClick={() => handlePageChange(currentPage + 1)}
            >
              <button className="page-link">Next</button>
            </li>
          </ul>
        </nav>
        <div className="d-flex align-items-center">
          <span className="me-2 ">Go to page:</span>
          <input
            type="text"
            className="form-control form-control-sm"
            style={{ width: "60px" }}
            value={inputPage}
            onChange={handlePageInputChange}
            onKeyDown={handlePageInputSubmit}
            min="1"
            max={totalPages}
          />
        </div>
        <p className="table-data">
          Page {currentPage} of {totalPages}
        </p>
      </div>
    </div>
  );
}

export default Table;
