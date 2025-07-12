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

// src/data/orders.ts

// 1. Full details used by OrderReviewPage
export interface OrderDetails {
  id: string;
  title: string; // e.g. "Order Review"
  submittedAt: string; // ISO datetime
  orderType: string;
  cryptoSent: string;
  fiatAmount: number;
  exchangeRate: string;
  walletReceived: string;
  bankName: string;
  cryptoAmount: string;
  admin: string;
  accountNumber: string;
  accountHolder: string;
  userName: string;
  kycStatus: string;
  totalOrders: number;
  userEmail: string;
  userPhone: string;
  userId: string;
  status: "completed" | "pending" | "cancelled" | "failed";
}

// 2. Summary used in table
export type OrderSummary = Pick<
  OrderDetails,
  | "id"
  | "userId"
  | "orderType"
  | "fiatAmount"
  | "cryptoSent"
  | "userName"
  | "submittedAt"
  | "status"
> & { admin: string };

// 3. Generate mock full details
export const ordersDetails: OrderDetails[] = Array.from({ length: 30 }).map(
  (_, i) => {
    const id = `ord-${i + 1}`;
    return {
      id,
      title: "Order Review",
      submittedAt: "2025-06-22T14:00:00",
      orderType: ["Sell Crypto", "Sell Gift Card"][i % 2],
      cryptoSent: ["0.005 BTC", "100 USD Giftcard"][i % 2],
      fiatAmount: 200_000 + i * 1000,
      exchangeRate: i % 2 === 0 ? "₦40,000/BTC" : "₦1,000/USD",
      walletReceived: i % 2 === 0 ? "b31989087ytrkjsdjf2403kj…" : "",
      bankName: "Kuda Bank",
      accountNumber: (1234567890 + i).toString(),
      accountHolder: `Amaka Johnson`,
      userName: `Amaka Johnson`,
      cryptoAmount: ["0.0012 BTC", "100 USDT", "0.45 ETH", "0.0021 BTC"][i % 4],
      admin: "Abolaji Joseph",
      kycStatus: "Verified",
      totalOrders: 4,
      userEmail: "amakajohnson@gmail.com",
      userPhone: "+234812345678",
      userId: `USR_${1000 + i}`,
      status: ["completed", "cancelled", "pending", "failed"][
        i % 4
      ] as OrderDetails["status"],
    };
  }
);

// 4. Derive the summary array for the table
export const allOrders: OrderSummary[] = ordersDetails.map((o) => ({
  id: o.id,
  userId: o.userId,
  orderType: o.orderType,
  fiatAmount: o.fiatAmount,
  cryptoSent: o.cryptoSent,
  admin: "Abolaji Joseph",
  submittedAt: o.submittedAt,
  status: o.status,
}));
