import React, { useEffect, useState } from "react";

export interface AlertProps {
  type: "success" | "error" | "warning";
  content: React.ReactNode;
  onClose: () => void;
}

export default function Alert({ type, content, onClose }: AlertProps) {
  const [visible, setVisible] = useState(false);

  console.log("Type:", type, "Content: ", content);

  useEffect(() => {
    setVisible(true);
    const hide = setTimeout(() => setVisible(false), 3000);
    return () => clearTimeout(hide);
  }, []);

  // once slide-out transition ends, fire onClose
  useEffect(() => {
    if (!visible) {
      const unmount = setTimeout(onClose, 300);
      return () => clearTimeout(unmount);
    }
  }, [visible, onClose]);

  const borderClass =
    type === "success"
      ? "bg-green-500"
      : type === "error"
      ? "bg-red-500"
      : "bg-yellow-500";

  return (
    <div
      className={[
        "fixed top-4 right-4 border-[#D5D5D580] not-first-of-type:rounded-[8px] z-[120] px-3 py-2 ",
        borderClass,
        "shadow-lg transform transition-all duration-300 ease-in-out",
        visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0",
      ].join(" ")}
    >
      <div className="text-white text-xs font-quicksand-Semibold">
        {content}
      </div>
    </div>
  );
}
