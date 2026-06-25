import React, { useState } from "react";
import UserDashboard from "./components/UserDashboard";
import BankDashboard from "./components/BankDashboard";

function App() {
  const [role, setRole] = useState("user");

  return (
    <div style={{ padding: "20px" }}>
      <h1>Loan Recommendation System</h1>

      <button onClick={() => setRole("user")}>User</button>
      <button onClick={() => setRole("bank")}>Bank</button>

      {role === "user" ? <UserDashboard /> : <BankDashboard />}
    </div>
  );
}

export default App;