import React from "react";
import OrbitalLoader from "./OrbitalLoader";

const Loading = ({
  title = "Loading Insync",
  subtitle = "Preparing your workspace",
}) => {
  return <OrbitalLoader title={title} statusText={subtitle} fullScreen />;
};

export default Loading;