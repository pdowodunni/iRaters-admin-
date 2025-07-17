// src/pages/dashboard/UserDetailsPage.tsx
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CheveronDown } from "../../assets/icons";
import UpdateStatusButton from "../../components/shared/status-dropdown";

export interface UserDetails {
  id: string;
  name: string;
  email: string;
  phone: string;
  transactions: number;
  joinedAt: string;
  kycStatus: "verified" | "pending" | "unverified";
  referralCode: string;
  referrals: number;
  registrationDate: string;
  kycDocumentType: string;
  kycApprovalDate: string;
  flagged: boolean;
  accountStatus: "Active" | "Suspended" | "Banned";
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  dateLinked: string;
  lastLogin: string;
  lastIp: string;
}

export default function UserDetailsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const user = location.state as UserDetails | undefined;

  const handleStatusSelect = (value: string)=>{
    // THE ACTION (PROLLY AN ENDPOINT OR SOMETHING) HERE, EVERYWHERE GOOD
    console.log(value)
  }

  if (!user) {
    // no state passed—redirect back
    navigate(-1);
    return null;
  }

  const fmt = (iso: string) => {
    const d = new Date(iso);
    return (
      d.toLocaleDateString(undefined, {
        month: "long",
        day: "numeric",
        year: "numeric",
      }) +
      " " +
      d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })
    );
  };

  return (
    <div className="space-y-10 w-full details-wrapper py-6 overflow-y">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 px-4 md:px-12 py-6 border-b-[2px] border-[#EAECF0]">
        <div>
          <p className="text-3xl font-quicksand-Semibold">{user.name}</p>
          <p className="text-[16px]">
            User ID: <span className="text-sm">{user.id}</span>
          </p>
          <p className="text-sm">Joined on {fmt(user.joinedAt)}</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 border border-primary-2 text-primary-2 rounded-lg hover:bg-indigo-50">
          <span>Download Details</span>
        </button>
      </div>

      <div className="grid xl:grid-cols-2 gap-6 px-1 md:px-6">
        <div className="bg-[#F4F6FA] rounded-xl p-3 md:p-6 space-y-10">
          <section className="flex flex-col gap-6">
            <p className="text-2xl font-quicksand-bold">Basic Information</p>
            <dl className="grid grid-cols-2 gap-y-6">
              <dt className="text-gray-600">Full Name</dt>
              <dd>{user.name}</dd>
              <dt className="text-gray-600">Email</dt>
              <dd>{user.email}</dd>
              <dt className="text-gray-600">Phone</dt>
              <dd>{user.phone}</dd>
              <dt className="text-gray-600">Referral Code</dt>
              <dd>{user.referralCode}</dd>
              <dt className="text-gray-600">Referrals</dt>
              <dd>{user.referrals}</dd>
              <dt className="text-gray-600">Registration Date</dt>
              <dd>{user.registrationDate}</dd>
            </dl>
          </section>
          <section className="flex flex-col gap-6">
            <p className="text-2xl font-quicksand-bold">
              Verification & Status
            </p>
            <dl className="grid grid-cols-2 gap-y-6">
              <dt className="text-gray-600">KYC Status</dt>
              <dd>{user.kycStatus}</dd>
              <dt className="text-gray-600">Document Type</dt>
              <dd>{user.kycDocumentType}</dd>
              <dt className="text-gray-600">Approval Date</dt>
              <dd>{user.kycApprovalDate}</dd>
              <dt className="text-gray-600">Flagged</dt>
              <dd>{user.flagged ? "Yes" : "No"}</dd>
              <dt className="text-gray-600">Account Status</dt>
              <dd>{user.accountStatus}</dd>
            </dl>
          </section>
        </div>

        <div className="bg-[#F4F6FA] rounded-xl p-6 space-y-10">
          <section className="flex flex-col gap-6">
            <p className="text-[20px] font-quicksand-bold">
              Linked Bank Accounts
            </p>
            <dl className="grid grid-cols-2 gap-y-6">
              <dt className="text-gray-600">Bank Name</dt>
              <dd>{user.bankName}</dd>
              <dt className="text-gray-600">Account Number</dt>
              <dd>{user.accountNumber}</dd>
              <dt className="text-gray-600">Account Holder</dt>
              <dd>{user.accountHolder}</dd>
              <dt className="text-gray-600">Date Linked</dt>
              <dd>{user.dateLinked}</dd>
            </dl>
          </section>
          <section className="flex flex-col gap-6">
            <p className="text-2xl font-quicksand-bold">Log In Info</p>
            <dl className="grid grid-cols-2 gap-y-6">
              <dt className="text-gray-600">Last Log In</dt>
              <dd>{fmt(user.lastLogin)}</dd>
              <dt className="text-gray-600">Last Known IP</dt>
              <dd>{user.lastIp}</dd>
            </dl>
          </section>
        </div>
      </div>

      <div className="p-6 flex justify-end">

        <UpdateStatusButton label="Update Status"
        onSelect={handleStatusSelect}
        actions={[
          { label: "Suspend", value: "suspend" },
          { label: "Reinstate", value: "reinstate" },
          { label: "Ban", value: "ban" },
        ]}/>
      </div>
    </div>
  );
}
