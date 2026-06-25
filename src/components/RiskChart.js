import React from "react";
import Plot from "react-plotly.js";

const RiskChart = ({ data }) => {
  const counts = { Low: 0, Medium: 0, High: 0 };

  data.forEach(d => counts[d.risk]++);

  return (
    <Plot
      data={[
        {
          labels: Object.keys(counts),
          values: Object.values(counts),
          type: "pie"
        }
      ]}
      layout={{ title: "Risk Distribution" }}
    />
  );
};

export default RiskChart;