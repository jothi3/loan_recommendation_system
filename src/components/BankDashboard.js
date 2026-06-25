import React from "react";
import RiskChart from "./RiskChart";

const BankDashboard = () => {
  const applicants = [
    { name: "User1", risk: "Low" },
    { name: "User2", risk: "High" },
    { name: "User3", risk: "Medium" }
  ];

  return (
    <div>
      <h2>Bank Dashboard</h2>

      {applicants.map((a, i) => (
        <p key={i}>
          {a.name} → {a.risk}
        </p>
      ))}

      <RiskChart data={applicants} />
    </div>
  );
};

export default BankDashboard;