import React from "react";

const EmptyState = ({ icon, title, message, action, onAction }) => {
  return (
    <div className="text-center py-12">
      <div className="text-6xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-6">{message}</p>
      {action && onAction && (
        <button
          onClick={onAction}
          className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
        >
          {action}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
