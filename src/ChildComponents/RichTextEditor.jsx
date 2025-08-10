import React, { forwardRef, useRef } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

// Define your base image URL here.
// This should be the URL where your uploaded images are publicly accessible.
// For example: "http://localhost:5000/uploads/" or "https://your-cdn.com/images/"
// You might get this from an environment variable (e.g., process.env.REACT_APP_IMAGE_BASE_URL )
const BASE_IMAGE_SERVER_URL = "YOUR_BASE_IMAGE_SERVER_URL_HERE"; // <<< IMPORTANT: Set this to your actual base URL

const QuillEditor = forwardRef(
  (
    {
      value,
      onChange,
      uploadUrl, // your backend image upload URL
      getAuthToken, // optional function to get auth token (if needed)
      placeholder = "",
      modules: userModules,
      formats = [
        "header",
        "bold",
        "italic",
        "underline",
        "strike",
        "blockquote",
        "list",
        "bullet",
        "link",
        "image",
      ],
    },
    ref
  ) => {
    const quillRef = useRef(null);

    // Image upload handler
    const imageHandler = () => {
      const input = document.createElement("input");
      input.setAttribute("type", "file");
      input.setAttribute("accept", "image/*");
      input.click();

      input.onchange = async () => {
        const file = input.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("image", file);

        try {
          const headers = {};
          if (getAuthToken) {
            const token = getAuthToken();
            if (token) headers["Authorization"] = token;
          }

          const res = await fetch(uploadUrl, {
            method: "POST",
            body: formData,
            headers,
          });

          const data = await res.json();
          if (!data?.image)
            throw new Error("No image URL returned from upload");

          // --- START OF IMPORTANT CHANGE ---
          // Construct the full image URL using your base server URL and the filename from the backend
          const fullImageUrl = `${BASE_IMAGE_SERVER_URL}${data.image}`;
          // --- END OF IMPORTANT CHANGE ---

          const quill = quillRef.current.getEditor();
          const range = quill.getSelection(true);
          quill.insertEmbed(range.index, "image", fullImageUrl); // Use the full URL here
          quill.setSelection(range.index + 1);
        } catch (error) {
          console.error("Image upload failed:", error);
          alert("Image upload failed. See console for details.");
        }
      };
    };

    // Default modules with toolbar + image handler
    const modules = {
      toolbar: {
        container: [
          [{ header: [1, 2, false] }],
          ["bold", "italic", "underline", "strike", "blockquote"],
          [{ list: "ordered" }, { list: "bullet" }],
          ["link", "image"],
          ["clean"],
        ],
        handlers: {
          image: imageHandler,
        },
      },
      clipboard: { matchVisual: false },
      ...userModules,
    };

    return (
      <ReactQuill
        ref={(el) => {
          quillRef.current = el;
          if (typeof ref === "function") ref(el);
          else if (ref) ref.current = el;
        }}
        value={value}
        onChange={onChange}
        modules={modules}
        formats={formats}
        placeholder={placeholder}
        theme="snow"
        className="bg-white"
      />
    );
  }
);

export default QuillEditor;
