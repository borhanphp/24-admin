import React, { useState, useEffect } from "react";

const TopBarLoader = ({ loading }) => {
  return (
    loading && (
      <div className="top-bar-loader">
        <div className="loader-bar"></div>
      </div>
    )
  );
};

export default TopBarLoader;
