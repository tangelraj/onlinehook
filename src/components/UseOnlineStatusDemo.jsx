import React from "react";
import { useOnlineStatus } from "../hooks/useOnlineStatus";

export default function UseOnlineStatusDemo() {
  const isOnline = useOnlineStatus();

  return (
    <div
      className={`p-6 max-w-sm mx-auto rounded-xl text-center text-white shadow-md transition-colors duration-500`}
      style={{ backgroundColor: isOnline ? "#16a34a" : "#dc2626" }} // green if online, red if offline
    >
      <h1 className="text-xl font-bold mb-4">Online Status</h1>
      <p className="text-lg">
        {isOnline ? "You are online 🌐" : "You are offline ❌"}
      </p>
    </div>
  );
}
