export interface StatusBadgeType {
  status:
    | "success"
    | "failed"
    | "pending"
    | "cancelled"
    | "verified"
    | "unverified"
    | "active"
    | "completed"
    | "inactive";
}
