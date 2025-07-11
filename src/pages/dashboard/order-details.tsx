// src/pages/dashboard/OrderReviewPage.tsx
import React, { useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import { useDropzone } from "react-dropzone";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Paperclip, UploadCloud } from "lucide-react";
import { DownloadCloud } from "../../assets/icons";
import { orders, OrderDetails } from "../../data/orders"; // see note below

export default function OrderReviewPage() {
  const { id } = useParams<{ id: string }>();
  const order = orders.find((o) => o.id === id) as OrderDetails;

  const fmt = (iso: string) => {
    const d = new Date(iso);
    return (
      d.toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" }) +
      " " +
      d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })
    );
  };

  // Tiptap editor
  const editor = useEditor({ extensions: [StarterKit], content: "" });

  // Dropzone
  const [files, setFiles] = useState<File[]>([]);
  const onDrop = useCallback((accepted: File[]) => setFiles(accepted), []);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [], "application/pdf": [] },
    maxSize: 5 * 1024 * 1024,
  });

  return (
    <div className="space-y-6 w-full pb-20">
      {/* Top Header */}
      <div className="flex justify-between items-center px-12 py-6 border-b-[2px] border-[#EAECF0] bg-white rounded-t-xl">
        <div>
          <p className="text-3xl font-quicksand-Semibold">{order.title}</p>
          <p className="text-[16px]">
            Order ID: <span className="text-sm">{order.id}</span>
          </p>
          <p className="text-sm">Submitted on {fmt(order.submittedAt)}</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 border border-primary-2 text-primary-2 rounded-lg hover:bg-indigo-50">
          <DownloadCloud />
          <span>Download Receipt</span>
        </button>
      </div>

      {/* Info Cards */}
      <div className="grid md:grid-cols-2 gap-6 px-6">
        {/* Order Details */}
        <div className="bg-[#F4F6FA] rounded-xl p-6 space-y-8">
          <section className="space-y-4">
            <p className="text-[20px] font-quicksand-bold">Order Details</p>
            <dl className="grid grid-cols-2 gap-y-4">
              {[
                ["Order Type", order.orderType],
                ["Crypto Sent", order.cryptoSent],
                ["Fiat Amount", order.fiatAmount],
                ["Exchange Rate", order.exchangeRate],
                ["Wallet Received", order.walletReceived],
              ].map(([dt, dd]) => (
                <React.Fragment key={dt}>
                  <dt className="text-gray-600">{dt}</dt>
                  <dd className="flex items-center">
                    {dd}{" "}
                    {dt === "Wallet Received" && (
                      <Paperclip className="ml-2 h-4 w-4 text-gray-500" />
                    )}
                  </dd>
                </React.Fragment>
              ))}
            </dl>
          </section>

          <section className="space-y-4">
            <p className="text-[20px] font-quicksand-bold">Payout Details</p>
            <dl className="grid grid-cols-2 gap-y-4">
              {[
                ["Bank Name", order.bankName],
                ["Account Number", order.accountNumber],
                ["Account Name", order.accountHolder],
              ].map(([dt, dd]) => (
                <React.Fragment key={dt}>
                  <dt className="text-gray-600">{dt}</dt>
                  <dd className="flex items-center">
                    {dd}{" "}
                    {dt === "Account Number" && (
                      <Paperclip className="ml-2 h-4 w-4 text-gray-500" />
                    )}
                  </dd>
                </React.Fragment>
              ))}
            </dl>
          </section>
        </div>

        {/* User Info */}
        <div className="bg-[#F4F6FA] rounded-xl p-6 space-y-8">
          <section className="space-y-4">
            <p className="text-[20px] font-quicksand-bold">User Info</p>
            <dl className="grid grid-cols-2 gap-y-4">
              {[
                ["User Full Name", order.userName],
                ["KYC Status", order.kycStatus],
                ["Total Orders", order.totalOrders.toString()],
                ["Email", order.userEmail],
                ["Phone Number", order.userPhone],
                ["User ID", order.userId],
              ].map(([dt, dd]) => (
                <React.Fragment key={dt}>
                  <dt className="text-gray-600">{dt}</dt>
                  <dd>{dd}</dd>
                </React.Fragment>
              ))}
            </dl>
          </section>
        </div>
      </div>

      {/* Attach Message */}
      <div className="px-6">
        <p className="text-gray-700 mb-2">Attach Message (optional)</p>
        <div className="border border-gray-200 rounded-lg p-2">
          <EditorContent editor={editor} />
        </div>
      </div>

      {/* Image Upload */}
      <div className="px-6">
        <p className="text-gray-700 mb-2">Image</p>
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer ${
            isDragActive ? "border-blue-400 bg-blue-50" : "border-gray-200"
          }`}
        >
          <input {...getInputProps()} />
          <UploadCloud className="mx-auto mb-2 h-8 w-8 text-gray-400" />
          <p className="text-gray-500">Upload Image</p>
          <p className="text-gray-400 text-sm">
            Supported format: jpeg, png, pdf. Max file size: 5 mb
          </p>
        </div>
        {files.length > 0 && (
          <ul className="mt-2 text-gray-700">
            {files.map((f) => (
              <li key={f.name}>{f.name}</li>
            ))}
          </ul>
        )}
      </div>

      {/* Footer Actions */}
      <div className="flex justify-end items-center px-6 py-4 bg-white rounded-b-xl shadow">
        <button className="px-6 py-3 border border-gray-300 rounded-lg mr-4">
          Cancel
        </button>
        <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg flex items-center space-x-2">
          <span>Update Status</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
    </div>
);
