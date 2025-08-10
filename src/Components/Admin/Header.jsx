import { useMutation, useQueryClient } from "@tanstack/react-query";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";

import FacebookStyleLoader from "../../ChildComponents/Loading";
import SubNav from "../../ChildComponents/SubNav";
import profileIcon from "../../image/profile.png";
import { logout } from "../../store/actions/userActions";

function Header({ data }) {
  // const { client } = useSelector((state) => state.client);

  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const location = useLocation();
  const [activeMobile, setActiveMobile] = useState(false);
  const [megaNav, setMegaNav] = useState(false);
  const [loading, setLoading] = useState(false);

  const containerRef = useRef(null);
  const megaNavRef = useRef(null);

  const [isMouseDown, setIsMouseDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const mobileNav = () => setActiveMobile(!activeMobile);

  const handleMouseDown = (e) => {
    setIsMouseDown(true);
    setStartX(e.clientX);
    setScrollLeft(containerRef.current.scrollLeft);
    containerRef.current.style.cursor = "grabbing";
  };

  const handleMouseMove = (e) => {
    if (!isMouseDown) return;
    const x = e.clientX - startX;
    containerRef.current.scrollLeft = scrollLeft - x;
  };

  const handleMouseUp = () => {
    setIsMouseDown(false);
    containerRef.current.style.cursor = "grab";
  };

  const handleMouseLeave = () => {
    if (isMouseDown) {
      setIsMouseDown(false);
      containerRef.current.style.cursor = "grab";
    }
  };

  const openMegaNav = () => {
    setMegaNav(!megaNav);
  };

  // Close megaNav on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        megaNavRef.current &&
        !megaNavRef.current.contains(event.target) &&
        !event.target.classList.contains("sub-mega-nav-point")
      ) {
        setMegaNav(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const logOutHandler = (e) => {
    e.preventDefault();
    dispatch(logout());
    setLoading(false);
    navigate("/login");
  };

  if (loading) {
    return <FacebookStyleLoader />;
  }

  return (
    <>
      {/* Main nav */}
      <div className="bg-white shadow-sm nav-text-size sticky-top">
        <div className="container-fluid">
          <div className="row">
            <div className="col admin-logo cursor d-flex">
              <span
                className="material-symbols-outlined mt-3 fs-3 mobile-open-nav"
                onClick={mobileNav}
              >
                arrow_menu_open
              </span>
              {/* <img className="p-3 img-fluid" src={logoImage} alt="" /> */}
              <h4 className="mt-3 fw-bold text-warning">News Admin Panel</h4>
            </div>
            <div className="col lg-nav">
              <nav className="navbar navbar-expand-lg">
                <ul className="navbar-nav m-auto mb-lg-0 nav-text-size">
                  {data.map((item, index) => {
                    const isActive = location.pathname.startsWith(item.url);
                    return (
                      <li
                        key={index}
                        className={`${item.className} nav-item  `}
                      >
                        <Link
                          className={`nav-link d-flex align-items-center no-wrap ${
                            isActive ? "active-admin-nav" : ""
                          }`}
                          to={item.url}
                        >
                          {item.icon && (
                            <span className="material-symbols-outlined me-2 ">
                              {item.icon}
                            </span>
                          )}
                          {item.label && (
                            <span className="no-wrap">{item.label}</span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>
            <div className="col d-flex justify-content-end">
              <span className="material-symbols-outlined text-primary mx-2 cursor mt-3">
                sms
              </span>
              <span className="material-symbols-outlined text-primary cursor mx-2 mt-3">
                notifications_active
              </span>
              <div
                className="profile p-2 cursor sub-mega-nav-point"
                onClick={openMegaNav}
              >
                <img className="img-fluid shadow" src={profileIcon} alt="" />
                {megaNav && (
                  <div
                    className="sub-mega-nav shadow bg-white p-3 rounded-3"
                    ref={megaNavRef}
                  >
                    <nav className="navbar">
                      <ul className="navbar-nav nav-text-size">
                        <li className="nav-item">
                          <Link
                            className="nav-link d-flex align-items-center"
                            to="/profile"
                          >
                            <span className="material-symbols-outlined me-2">
                              account_circle
                            </span>
                            Profile
                          </Link>
                        </li>
                        <hr
                          style={{
                            margin: "10px 0",
                          }}
                        />
                        <li className="nav-item">
                          <Link
                            className="nav-link d-flex align-items-center text-danger fw-bold"
                            to="/"
                            onClick={logOutHandler}
                          >
                            <span className="material-symbols-outlined me-2">
                              logout
                            </span>
                            LogOut
                          </Link>
                        </li>
                      </ul>
                    </nav>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        {/* Mobile Nav */}
        <div
          onClick={mobileNav}
          className={`overlay-mobile ${activeMobile ? "active" : ""}`}
        >
          <div
            className={`bg-white mobile-nav-view shadow p-2 ${
              activeMobile ? "active" : ""
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-logo cursor d-flex justify-content-between">
              <h4 className="mt-3 fw-bold text-warning">News Admin Panel</h4>
              <span
                className="material-symbols-outlined mt-3 fs-3 mobile-open-nav text-end"
                onClick={mobileNav}
              >
                arrow_menu_close
              </span>
            </div>
            <div className="mt-2">
              <nav className="navbar navbar-expand-lg">
                <ul className="navbar-nav flex-column">
                  {data.map((item, index) => {
                    const isActive = location.pathname.startsWith(item.url);
                    return (
                      <li key={index} className="nav-item" onClick={mobileNav}>
                        <Link
                          className={`nav-link d-flex align-items-center ${
                            isActive
                              ? "fw-bold border-start border-primary border-3 my-2 active-site-nav"
                              : ""
                          }`}
                          to={item.url}
                        >
                          {item.icon && (
                            <span className="material-symbols-outlined me-2">
                              {item.icon}
                            </span>
                          )}
                          {item.label}
                          {isActive ? (
                            <span class="material-symbols-outlined ms-2 active-icon">
                              play_circle
                            </span>
                          ) : (
                            ""
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>
      {/* Sub nav */}
      {data.map((item, index) => {
        const isActive = location.pathname.startsWith(item.url);
        return (
          <div key={index} className={`${item.className} nav-item mt-3`}>
            {isActive && item.subNav && item.subNav.length > 0 && (
              <div
                ref={containerRef}
                className="subnav-scroll-container mt-2 container-fluid text-center"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseLeave}
              >
                <div className="subnav">
                  {item.subNav.map((subItem, subIndex) => (
                    <SubNav
                      key={subIndex}
                      url={subItem.url}
                      icon={subItem.icon}
                      title={subItem.label}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </>
  );
}

export default Header;
