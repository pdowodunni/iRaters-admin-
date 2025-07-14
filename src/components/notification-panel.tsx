import React, { useState } from "react";
import { X } from "lucide-react"; // or wherever your “X” icon comes from
import { CloseCircle, MessageText, Search } from "../assets/icons";

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string; // ISO
}

export interface NotificationsPanelProps {
  notifications: Record<"Today" | "Yesterday", NotificationItem[]>;
  onClose: () => void;
}

export default function NotificationsPanel({
  notifications,
  onClose,
}: NotificationsPanelProps) {
  const [filter, setFilter] = useState("");

  const fmtDate = (iso: string) =>
    new Date(iso).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    }) +
    " • " +
    new Date(iso).toLocaleTimeString(undefined, {
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div className="absolute top-full right-0 mt-2 w-[400px] bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-22">
      <div className="flex justify-between items-center px-4 py-3 border-b border-[#D5D5D5]">
        <div>
          <p className="font-semibold">Notifications</p>
          <p className="text-xs text-gray-500">
            You have {Object.values(notifications).flat().length} notifications
            today
          </p>
        </div>
        <button onClick={onClose}>
          <CloseCircle />
        </button>
      </div>

      <div className="p-3">
        <div className="relative">
          <span className="absolute inset-y-0 left-3 flex items-center">
            <Search />
          </span>
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Search"
            className="w-full ps-10 pe-4 py-2 bg-[#EEF1FF] rounded-full text-sm focus:outline-none"
          />
        </div>
      </div>

      <div className="max-h-[400px] overflow-y-auto">
        {(["Today", "Yesterday"] as const).map((day) => {
          const list = notifications[day].filter((n) =>
            n.title.toLowerCase().includes(filter.toLowerCase())
          );
          if (list.length === 0) return null;
          return (
            <div key={day} className="px-4 py-2">
              <p className="text-xs font-medium text-gray-400 mb-2">{day}</p>
              {list.map((n) => (
                <div
                  key={n.id}
                  className="flex items-start space-x-3 py-3 border-b border-[#D5D5D5] last:border-0"
                >
                  <div className="flex-shrink-0 w-8 h-8 bg-primary-2 rounded-full flex items-center justify-center">
                    <MessageText />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{n.title}</p>
                    <p className="text-xs text-gray-500 leading-tight">
                      {n.message}
                    </p>
                    <p className="text-[10px] text-gray-400 mt-1">
                      {fmtDate(n.timestamp)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
