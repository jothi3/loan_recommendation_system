import React, { useState } from "react";
import UserForm from "./UserForm";
import RecommendationChart from "./RecommendationChart";

const UserDashboard = () => {
  const [result, setResult] = useState(null);

  const handleSubmit = (data) => {
    const score = Number(data.creditScore);

    let risk = "Low";
    if (score < 600) risk = "High";
    else if (score < 750) risk = "Medium";

    setResult({
      ...data,
      risk,
      approvalChance: score / 10
    });
  };

  return (
    <div>
      <h2>User Dashboard</h2>

      <UserForm onSubmit={handleSubmit} />

      {result && (
        <>
          <p>Risk: {result.risk}</p>
          <p>Approval Chance: {result.approvalChance}%</p>

          <RecommendationChart data={[result]} />
        </>
      )}
    </div>
  );
};

export default UserDashboard;