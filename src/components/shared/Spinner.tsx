// src/components/Spinner.tsx
import React from "react";

const Spinner = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-50">
      <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );
};

export default Spinner;
