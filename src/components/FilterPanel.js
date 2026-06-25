import React from "react";

const FilterPanel = ({ filters, setFilters }) => {
  return (
    <div style={{ marginBottom: "20px" }}>
      <label>
        Min Score:
        <input
          type="number"
          value={filters.minScore}
          onChange={(e) =>
            setFilters({ ...filters, minScore: Number(e.target.value) })
          }
          style={{ marginLeft: "10px", width: "60px" }}
        />
      </label>
    </div>
  );
};

export default FilterPanel;