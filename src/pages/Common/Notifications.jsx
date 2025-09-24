import React from "react";

export default function Notifications({ notifications = [] }) {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Notifications</h2>
      <div className="bg-white shadow-md rounded-lg p-4">
        {notifications.length === 0 ? (
          <p className="text-gray-500 text-center">No new notifications</p>
        ) : (
          <ul className="divide-y divide-gray-200">
            {notifications.map((item, index) => (
              <li key={index} className="py-3 flex items-start">
                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold">
                  {item.title.charAt(0)}
                </div>
                <div className="ml-3">
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
