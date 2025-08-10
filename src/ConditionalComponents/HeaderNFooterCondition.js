import React from "react";
import { useSelector } from "react-redux";

function HeaderNFooterCondition() {
  const { user } = useSelector((state) => state.auth);

  if (user && user.orgId) {
    return true;
  }
  return false;
}

export default HeaderNFooterCondition;
