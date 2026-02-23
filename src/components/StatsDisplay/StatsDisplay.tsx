import React from "react";
import type { StatsDisplayProps } from "../../types";

export default function StatsDisplay({text}) {
  return (
    <>
      <h1>StatsDisplay</h1>
      <p>{text.length}</p>
      <p>{text.split(" ").length}</p>
      <p>{text.split(" ").length / 3}.toFixed(1)</p>
      
    </>
  );
}
