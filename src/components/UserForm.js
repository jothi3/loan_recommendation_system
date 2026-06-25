import React, { useState } from "react";

const UserForm = ({ onSubmit }) => {
  const [form, setForm] = useState({
    loanAmount: "",
    income: "",
    creditScore: ""
  });

  return (
    <div>
      <input
        placeholder="Loan Amount"
        onChange={(e) => setForm({ ...form, loanAmount: e.target.value })}
      />

      <input
        placeholder="Annual Income"
        onChange={(e) => setForm({ ...form, income: e.target.value })}
      />

      <input
        placeholder="Credit Score"
        onChange={(e) => setForm({ ...form, creditScore: e.target.value })}
      />

      <button onClick={() => onSubmit(form)}>Submit</button>
    </div>
  );
};

export default UserForm;