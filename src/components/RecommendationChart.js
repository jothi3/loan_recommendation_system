import React from "react";
import Plot from "react-plotly.js";

const RecommendationChart = ({ data }) => {
  return (
    <Plot
      data={[
        {
          x: data.map(d => d.agent),
          y: data.map(d => d.queries),
          type: "bar",
          marker: { color: "blue" }
        }
      ]}
      layout={{
        width: 700,
        height: 400,
        title: "Agent Query Distribution"
      }}
    />
  );
};

export default RecommendationChart;