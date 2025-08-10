// QuillEditor.jsx (UPDATED for Enter/Space and Image Upload)
import React, { forwardRef, useRef, useMemo } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css"; // Ensure Quill's CSS is imported

// IMPORTANT: Define your base image URL here.
// This should be the public URL where your uploaded images are accessible.
// For example: "http://localhost:5000/uploads/" or "https://your-cdn.com/images/"
// If your backend returns just the filename (e.g., "image.png" ), this URL will be prepended.
// Make sure it ends with a slash if it's a directory.
const BASE_IMAGE_SERVER_URL = "YOUR_ACTUAL_BASE_IMAGE_SERVER_URL_HERE"; // <<< REPLACE THIS!

const QuillEditor = forwardRef(
  (
    {
      value,
      onChange, // This is field.onChange from react-hook-form
      uploadUrl, // Your backend image upload URL (e.g., /api/upload-image)
      getAuthToken, // Optional function to get auth token (if your upload endpoint needs it)
      placeholder = "",
      // We allow userModules and userFormats to extend the default ones
      userModules,
      userFormats,
    },
    ref // This is field.ref from react-hook-form
  ) => {
    const quillRef = useRef(null); // Ref for the internal ReactQuill instance

    // This function is called by ReactQuill when content changes
    const handleChange = (content, delta, source, editor) => {
      // We only pass the content (HTML string) to the parent's onChange handler
      onChange(content);
    };

    // Custom image upload handler
    const imageHandler = () => {
      const input = document.createElement("input");
      input.setAttribute("type", "file");
      input.setAttribute("accept", "image/*");
      input.click(); // Open file selection dialog

      input.onchange = async () => {
        const file = input.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("image", file); // 'image' should match your backend's expected field name

        try {
          const headers = {};
          if (getAuthToken) {
            const token = getAuthToken();
            if (token) {
              headers["Authorization"] = `Bearer ${token}`; // Assuming Bearer token
            }
          }

          // Perform the image upload
          const res = await fetch(uploadUrl, {
            method: "POST",
            body: formData,
            headers, // Include authentication headers if needed
          });

          if (!res.ok) {
            const errorData = await res.json();
            throw new Error(
              errorData.message || `HTTP error! status: ${res.status}`
            );
          }

          const data = await res.json();
          // The backend should return an object with a property containing the image filename/path
          if (!data?.image) {
            throw new Error("No image filename/path returned from upload");
          }

          // Construct the full, publicly accessible image URL
          const fullImageUrl = `${BASE_IMAGE_SERVER_URL}${data.image}`;

          // Get the Quill editor instance
          const quill = quillRef.current.getEditor();
          const range = quill.getSelection(true); // Get current selection range

          // Insert the image into the editor at the current cursor position
          quill.insertEmbed(range.index, "image", fullImageUrl);
          quill.setSelection(range.index + 1); // Move cursor after the inserted image
        } catch (error) {
          console.error("Image upload failed:", error);
          alert(`Image upload failed: ${error.message || "Unknown error"}`);
        }
      };
    };

    // Define modules for ReactQuill, memoized for performance
    const modules = useMemo(
      () => ({
        toolbar: {
          container: [
            [{ header: [1, 2, false] }],
            ["bold", "italic", "underline", "strike", "blockquote"],
            [{ list: "ordered" }, { list: "bullet" }],
            ["link", "image"], // This enables the image button in the toolbar
            ["clean"],
          ],
          handlers: {
            image: imageHandler, // Assign your custom image handler to the image button
          },
        },
        clipboard: {
          matchVisual: false,
        },
        // Explicitly add keyboard module, even if empty, to ensure it's not suppressed
        keyboard: {
          bindings: {
            // You can add custom bindings here if needed, but for now, let Quill handle defaults
          },
        },
        // Merge with any user-provided modules from the parent component
        ...userModules,
      }),
      [userModules] // Re-memoize if userModules change
    );

    // Define formats for ReactQuill, memoized for performance
    const formats = useMemo(
      () => [
        "header",
        "bold",
        "italic",
        "underline",
        "strike",
        "blockquote",
        "list",
        "bullet",
        "link",
        "image", // Ensure 'image' format is supported
        "clean", // Ensure 'clean' format is supported
        ...(userFormats || []), // Merge with any user-provided formats
      ],
      [userFormats]
    );

    return (
      <ReactQuill
        ref={(el) => {
          quillRef.current = el; // Internal ref to access Quill instance
          if (typeof ref === "function")
            ref(el); // Pass ref to parent if it's a function
          else if (ref) ref.current = el; // Pass ref to parent if it's an object ref
        }}
        value={value}
        onChange={handleChange} // Use our custom handleChange
        modules={modules} // Pass the configured modules
        formats={formats} // Pass the configured formats
        placeholder={placeholder}
        theme="snow"
        className="bg-white" // Re-add your styling class
      />
    );
  }
);

export default QuillEditor;
