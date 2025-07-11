import { useState, useEffect } from "react";

const DailyRatePage = () => {
  const [rate, setRate] = useState<string>("");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    // TODO: fetch existing rate from API
    // Example:
    // fetch("/api/system/daily-rate").then(r=>r.json()).then(data=>{
    //   setRate(data.rate);
    //   setLastUpdated(new Date(data.updatedAt));
    // });
    setLastUpdated(new Date("2025-06-06T10:05:00")); // mock
  }, []);

  const saveRate = () => {
    // TODO: POST rate to API
    setLastUpdated(new Date());
  };

  return (
    <div className="w-full">
      <div className="bg-white rounded-xl shadow p-6">
        <p className="text-[16px] font-quicksand-Semibold">Daily Rate</p>

        <div className="flex flex-col md:flex-row md:items-center md:space-x-6 mt-3 mb-1">
          <input
            type="text"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="Enter today’s rate e.g. 1 USD = 1475 NGN"
            className="flex-1 text-[15px] text-[#9CA3AF] bg-[#F4F6FA] rounded-lg px-4 py-5 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary transition"
          />
        </div>

        {lastUpdated && (
          <p className="text-[13px] text-[#9CA3AF] mt-1">
            Last updated:{" "}
            {lastUpdated.toLocaleDateString(undefined, {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
            {" at "}
            {lastUpdated.toLocaleTimeString(undefined, {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        )}

        {/* <----------- Bottom Line -----------> */}
        <div className="w-full h-[2px] bg-gray-200 my-8" />

        <div className="flex justify-end">
          <button className="w-[178px] h-[48px] bg-[#D2D4F0] grid content-center font-quicksand-Semibold text-[15px] rounded-lg">
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default DailyRatePage;
