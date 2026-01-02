import React from "react";

const Timer = ({ time }) => {
  const mm = String(Math.floor(time / 60)).padStart(2, "0");
  const ss = String(time % 60).padStart(2, "0");

  return <div className="time-value">{mm}:{ss}</div>;
};

export default Timer;
