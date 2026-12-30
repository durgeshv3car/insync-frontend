import React from "react";
import { OrbitalSpinner } from "./OrbitalLoader";

const CardLoader = ({ refreshKey }) => {
  return (
    <>
      {refreshKey && (
        <div className="card-loader">
          <OrbitalSpinner size={48} className="ks-orbital-overlay" />
        </div>
      )}
    </>
  );
};

export default CardLoader;