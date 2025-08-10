import React, { useRef, useState, useEffect } from "react";
import { FaUpload } from "react-icons/fa";
import Spinner from "react-bootstrap/Spinner";
import Button from "react-bootstrap/Button";
import "bootstrap/dist/css/bootstrap.min.css";

const ImageUpload = ({ label = "Upload Image", value, onChange, name }) => {
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  // Show preview when value is set externally (e.g., during editing)
  useEffect(() => {
    if (value && typeof value === "object") {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(value);
    } else if (typeof value === "string") {
      setPreview(value); // use string if URL
    } else {
      setPreview(null);
    }
  }, [value]);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setLoading(true);
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
      setLoading(false);
    };
    reader.readAsDataURL(file);

    if (onChange) {
      onChange(file); // Important for react-hook-form
    }
  };

  const handleClick = () => {
    fileInputRef.current.click();
  };

  const handleClear = () => {
    setPreview(null);
    fileInputRef.current.value = "";
    if (onChange) {
      onChange(null);
    }
  };

  return (
    <div className="mb-3">
      <label className="form-label fw-semibold">{label}</label>
      <div
        className="border border-secondary rounded d-flex align-items-center justify-content-center"
        style={{
          width: "150px",
          height: "150px",
          cursor: "pointer",
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#f8f9fa",
        }}
        onClick={handleClick}
      >
        {loading ? (
          <Spinner animation="border" variant="primary" />
        ) : preview ? (
          <img
            src={preview}
            alt="Preview"
            className="w-100 h-100 object-fit-cover"
          />
        ) : (
          <FaUpload size={30} className="text-muted" />
        )}
      </div>

      {preview && (
        <Button
          variant="danger"
          size="sm"
          onClick={handleClear}
          className="mt-2"
        >
          Clear Image
        </Button>
      )}

      <input
        type="file"
        accept="image/*"
        name={name}
        ref={fileInputRef}
        onChange={handleFileChange}
        className="d-none"
      />
    </div>
  );
};

export default ImageUpload;
