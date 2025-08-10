import { useQuery } from "@tanstack/react-query";
import Table from "../../ChildComponents/Table";
import { MdEditDocument } from "react-icons/md";
import {
  FaFacebook,
  FaYoutube,
  FaTwitter,
  FaInstagram,
  FaGooglePlay,
  FaApple,
  FaNewspaper,
  FaInfoCircle,
  FaMapMarkerAlt,
  FaShareAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

import { useGetInfo } from "../../store/api/generalSettingApi";
const IMAGE_URL = process.env.REACT_APP_IMAGE_URL;

function GenerelSettingList({ onEdit }) {
  const getInfo = useGetInfo();
  const {
    data: Data,
    isLoading: isLoading,
    error: error,
  } = useQuery({ queryKey: "genarel-seeting", queryFn: getInfo });

  const data = Data?.data;

  function stripHtmlTags(html) {
    if (!html) return "";
    return html.replace(/<[^>]*>?/gm, "");
  }

  if (isLoading) {
    return <div className="my-5 text-center fw-bold">Loading...</div>;
  }

  // Handle error state
  if (error) {
    return (
      <div className="my-5 text-center fw-bold text-danger">
        Error: {error.message}
      </div>
    );
  }

  return (
    <div className="container my-5">
      <div className="d-flex justify-content-end mb-3">
        <button
          onClick={() => onEdit(data)}
          className="btn btn-warning text-white fs-4 mx-2"
          aria-label="Edit Document"
          type="button"
        >
          <MdEditDocument />
        </button>
      </div>

      <div className="card shadow rounded-4 p-4 border-0">
        {/* Logo and Heading */}
        <div className="d-flex align-items-center mb-4 border-bottom pb-3">
          <img
            src={`${IMAGE_URL}/${data?.logo}`} // Adjust path
            alt="Logo"
            className="me-4"
            style={{
              width: "90px",
              height: "90px",
              objectFit: "contain",
              borderRadius: "12px",
            }}
          />
          <div>
            <h2 className="fw-bold mb-1">{data?.websiteName}</h2>
            <p className="text-muted fst-italic mb-0">
              <FaInfoCircle className="text-primary me-2" /> {data?.tagLine}
            </p>
          </div>
        </div>

        {/* Info Rows */}
        <div className="row gy-3 mb-4">
          <div className="col-md-6">
            <p>
              <strong>Title:</strong> {data?.websiteTitle}
            </p>
            <p>
              <FaEnvelope className="me-2 text-secondary" />
              <a
                href={`mailto:${data?.email}`}
                className="text-decoration-none"
              >
                {data?.email}
              </a>
            </p>
            <p>
              <FaPhoneAlt className="me-2 text-secondary" /> {data?.phone}
            </p>
            <p>
              <FaPhoneAlt className="me-2 text-secondary" /> {data?.mobile}
            </p>
          </div>
          <div className="col-md-6">
            <p>
              <FaMapMarkerAlt className="me-2 text-danger" /> {data?.address}
            </p>
            <p>
              <strong>Meta Description:</strong>{" "}
              {stripHtmlTags(data?.metaDescription)}
            </p>
            <p>
              <strong>Created:</strong>{" "}
              {new Date(data?.createdAt).toLocaleString()}
            </p>
            <p>
              <strong>Updated:</strong>{" "}
              {new Date(data?.updatedAt).toLocaleString()}
            </p>
          </div>
        </div>

        {/* Social Media */}
        <div className="border-top pt-3 mb-4">
          <h5 className="fw-semibold mb-3">
            <FaShareAlt className="me-2 text-primary" /> Social Media
          </h5>
          <div className="d-flex flex-wrap gap-3">
            <a
              href={`https://${data?.facebook}`}
              className="btn btn-outline-primary btn-sm"
              target="_blank"
              rel="noreferrer"
            >
              <FaFacebook className="me-1" /> Facebook
            </a>
            <a
              href={`https://${data?.youtube}`}
              className="btn btn-outline-danger btn-sm"
              target="_blank"
              rel="noreferrer"
            >
              <FaYoutube className="me-1" /> YouTube
            </a>
            <a
              href={data?.twitterX}
              className="btn btn-outline-info btn-sm"
              target="_blank"
              rel="noreferrer"
            >
              <FaTwitter className="me-1" /> Twitter
            </a>
            <a
              href={data?.instagram}
              className="btn btn-outline-warning btn-sm text-dark"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram className="me-1" /> Instagram
            </a>
          </div>
        </div>

        {/* Apps & News */}
        <div className="border-top pt-3">
          <h5 className="fw-semibold mb-3">
            <FaShareAlt className="me-2 text-success" /> Apps & News
          </h5>
          <div className="d-flex flex-wrap gap-3">
            <a
              href={data?.playStore}
              className="btn btn-success btn-sm"
              target="_blank"
              rel="noreferrer"
            >
              <FaGooglePlay className="me-1" /> Play Store
            </a>
            <a
              href={data?.appsStore}
              className="btn btn-dark btn-sm"
              target="_blank"
              rel="noreferrer"
            >
              <FaApple className="me-1" /> App Store
            </a>
            <a
              href={data?.googleNews}
              className="btn btn-secondary btn-sm"
              target="_blank"
              rel="noreferrer"
            >
              <FaNewspaper className="me-1" /> Google News
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GenerelSettingList;
