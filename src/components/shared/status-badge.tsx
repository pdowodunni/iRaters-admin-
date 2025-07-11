import type { StatusBadgeType } from "../../types/dashboard-types";

function StatusBadge({ status }: StatusBadgeType) {
  let bgColor = "";
  let textColor = "";
  let dotColor = "";

  switch (status) {
    case "success":
      bgColor = "bg-[#ECFDF3]";
      dotColor = "bg-[#037847]";
      textColor = "text-[#037847]";
      break;
    case "failed":
      bgColor = "bg-[#FFDADA]";
      dotColor = "bg-[#BD2D2D]";
      textColor = "text-[#BD2D2D]";
      break;
    case "pending":
      bgColor = "bg-[#FDF4EC]";
      dotColor = "bg-[#DE9740]";
      textColor = "text-[#DE9740]";
      break;
    case "cancelled":
      bgColor = "bg-[#F2F4F7]";
      dotColor = "bg-[#364254]";
      textColor = "text-[#364254]";
      break;
    case "verified":
      bgColor = "bg-[#ECFDF3]";
      dotColor = "bg-[#037847]";
      textColor = "text-[#037847]";
      break;
    case "unverified":
      bgColor = "bg-[#F2F4F7]";
      dotColor = "bg-[#364254]";
      textColor = "text-[#364254]";
      break;
    case "active":
      bgColor = "bg-[#ECFDF3]";
      dotColor = "bg-[#037847]";
      textColor = "text-[#037847]";
      break;
    case "inactive":
      bgColor = "bg-[#F2F4F7]";
      dotColor = "bg-[#364254]";
      textColor = "text-[#364254]";
      break;
    case "completed":
      bgColor = "bg-[#ECFDF3]";
      dotColor = "bg-[#037847]";
      textColor = "text-[#037847]";
      break;
  }
  return (
    <span
      className={`px-2 py-1 text-xs font-medium rounded-full ${bgColor} ${textColor} w-fit flex gap-1.5 justify-center items-center`}
    >
      <span className={`w-[6px] aspect-square ${dotColor} rounded-full`} />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export default StatusBadge;
