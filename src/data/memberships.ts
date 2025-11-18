export interface Membership {
  id: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: Date;
  address: string;
  state: string;
  district: string;
  community?: string;
  bio?: string;
  status: "pending" | "approved" | "rejected";
  joinDate: Date;
  approvedDate?: Date;
}

export const memberships: Membership[] = [
  {
    id: "1",
    name: "Rahul Kumar",
    email: "rahul@email.com",
    phone: "+91-9876543210",
    dateOfBirth: new Date("1990-05-15"),
    address: "123 Main Street, Pune",
    state: "Maharashtra",
    district: "Pune",
    community: "OBC",
    bio: "Social activist working on community development",
    status: "approved",
    joinDate: new Date("2025-01-01"),
    approvedDate: new Date("2025-01-03"),
  },
  {
    id: "2",
    name: "Anjali Singh",
    email: "anjali@email.com",
    phone: "+91-9123456789",
    dateOfBirth: new Date("1992-08-20"),
    address: "456 Oak Avenue, Delhi",
    state: "Delhi",
    district: "Delhi",
    community: "SC",
    status: "approved",
    joinDate: new Date("2025-01-05"),
    approvedDate: new Date("2025-01-07"),
  },
  {
    id: "3",
    name: "Vikram Sharma",
    email: "vikram@email.com",
    phone: "+91-8765432109",
    dateOfBirth: new Date("1988-03-10"),
    address: "789 Pine Road, Bangalore",
    state: "Karnataka",
    district: "Bangalore",
    community: "General",
    status: "approved",
    joinDate: new Date("2025-01-10"),
    approvedDate: new Date("2025-01-12"),
  },
  {
    id: "4",
    name: "Neha Patel",
    email: "neha@email.com",
    phone: "+91-7654321098",
    dateOfBirth: new Date("1995-11-30"),
    address: "321 Elm Street, Mumbai",
    state: "Maharashtra",
    district: "Mumbai",
    community: "ST",
    status: "pending",
    joinDate: new Date("2025-01-14"),
  },
  {
    id: "5",
    name: "Sanjay Kumar",
    email: "sanjay@email.com",
    phone: "+91-6543210987",
    dateOfBirth: new Date("1987-07-22"),
    address: "654 Maple Drive, Chennai",
    state: "Tamil Nadu",
    district: "Chennai",
    community: "OBC",
    status: "approved",
    joinDate: new Date("2025-01-12"),
    approvedDate: new Date("2025-01-13"),
  },
];
