"use client";

import { useState } from "react";
import { clearToolkitMemory } from "@/lib/profile/toolkit-progress";

export default function ClearDeviceData() {
  const [message, setMessage] = useState("");
  return <div className="mt-4">
    <button type="button" className="rounded-full border bg-white px-4 py-2 text-sm font-medium hover:bg-gray-50" onClick={() => {
      try {
        const keys = Object.keys(localStorage).filter(key => key.startsWith("activepayos:"));
        keys.forEach(key => localStorage.removeItem(key));
        setMessage("Saved planning data cleared from this browser. Open calculator tabs can save again when you change inputs.");
      } catch { setMessage("Browser storage is unavailable. Temporary checklist progress has been cleared."); }
      finally { clearToolkitMemory(); }
    }}>Clear saved planning data</button>
    <p role="status" className="mt-2 text-sm text-gray-600">{message}</p>
  </div>;
}
