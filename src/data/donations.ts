export interface Donation {
  id: string;
  donorName: string;
  email: string;
  amount: number;
  currency: string;
  paymentMethod: "razorpay" | "upi" | "bank" | "offline";
  transactionId: string;
  status: "pending" | "completed" | "failed";
  donationType: "one-time" | "recurring";
  message?: string;
  date: Date;
}

export const donations: Donation[] = [
  {
    id: "1",
    donorName: "Anonymous",
    email: "donor@example.com",
    amount: 500,
    currency: "INR",
    paymentMethod: "razorpay",
    transactionId: "TXN-2025-001",
    status: "completed",
    donationType: "one-time",
    message: "Supporting the movement",
    date: new Date("2025-01-15"),
  },
  {
    id: "2",
    donorName: "Rajesh Gupta",
    email: "rajesh@email.com",
    amount: 1000,
    currency: "INR",
    paymentMethod: "upi",
    transactionId: "TXN-2025-002",
    status: "completed",
    donationType: "one-time",
    date: new Date("2025-01-14"),
  },
  {
    id: "3",
    donorName: "Priya Sharma",
    email: "priya@email.com",
    amount: 100,
    currency: "INR",
    paymentMethod: "razorpay",
    transactionId: "TXN-2025-003",
    status: "completed",
    donationType: "recurring",
    date: new Date("2025-01-13"),
  },
  {
    id: "4",
    donorName: "Vikram Singh",
    email: "vikram@email.com",
    amount: 2000,
    currency: "INR",
    paymentMethod: "bank",
    transactionId: "TXN-2025-004",
    status: "completed",
    donationType: "one-time",
    message: "Long-term supporter",
    date: new Date("2025-01-12"),
  },
  {
    id: "5",
    donorName: "Sunita Patel",
    email: "sunita@email.com",
    amount: 250,
    currency: "INR",
    paymentMethod: "upi",
    transactionId: "TXN-2025-005",
    status: "completed",
    donationType: "one-time",
    date: new Date("2025-01-10"),
  },
];
