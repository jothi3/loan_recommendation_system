import React, { useState, useEffect } from "react";
import RecommendationChart from "./RecommendationChart";
import FilterPanel from "./FilterPanel";
import { recommendations } from "../data/mockData";

const Dashboard = () => {
  const [filters, setFilters] = useState({ minScore: 0 });
  const [filteredData, setFilteredData] = useState(recommendations);

  useEffect(() => {
    const data = recommendations.filter(d => d.score >= filters.minScore);
    setFilteredData(data);
  }, [filters]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Agent Recommendation Dashboard</h2>
      <FilterPanel filters={filters} setFilters={setFilters} />
      <RecommendationChart data={filteredData} />
    </div>
  );
};

export default Dashboard;