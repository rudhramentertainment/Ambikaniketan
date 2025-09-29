// src/pages/Forbidden.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Forbidden() {
  return (
    <div className="p-10 text-center">
      <h1 className="text-2xl font-semibold mb-2">403 — No Access</h1>
      <p className="text-gray-600 mb-6">
        Your account doesn’t have access to any sections. Please contact an administrator.
      </p>
      <Link to="/" className="text-red-600 underline">Go to login</Link>
    </div>
  );
}
