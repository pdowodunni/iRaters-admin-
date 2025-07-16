// src/pages/dashboard/OrderReviewPage.tsx
import React, { useState, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDropzone } from "react-dropzone";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { type OrderDetails } from "../../types/dashboard-types";
import { CheveronDown, Copy, UploadCloud } from "../../assets/icons";
import { RichTextToolbar } from "../../components/text-editor-toolbar";

export default function OrderReviewPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const order = location.state as OrderDetails;

  if (!order) {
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


  const editor = useEditor({ extensions: [StarterKit], content: "" });

  const [files, setFiles] = useState<File[]>([]);
  const onDrop = useCallback((accepted: File[]) => setFiles(accepted), []);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [], "application/pdf": [] },
    maxSize: 5 * 1024 * 1024,
  });

  return (
    <div className="space-y-10 w-full table-wrapper">
      <div className="flex justify-between items-center px-12 py-6 border-b-[2px] border-[#EAECF0]">
        <div>
          <p className="text-3xl font-quicksand-Semibold">{order?.title}</p>
          <p className="text-[16px]">
            Order ID: <span className="text-sm">{order?.id}</span>
          </p>
          <p className="text-sm">Submitted on {fmt(order?.submittedAt)}</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 border border-primary-2 text-primary-2 rounded-lg hover:bg-indigo-50">
          <span>Download Receipt</span>
        </button>
      </div>
      <div className="grid md:grid-cols-2 gap-6 px-6">
        <div className="bg-[#F4F6FA] rounded-xl p-6 space-y-10">
          <section className="flex flex-col gap-6">
            <p className="text-[24px] font-quicksand-bold">Order Details</p>
            <dl className="grid grid-cols-2 gap-y-6">
              {[
                ["Order Type", order?.orderType],
                ["Crypto Sent", order?.cryptoSent],
                ["Fiat Amount", order?.fiatAmount],
                ["Exchange Rate", order?.exchangeRate],
                ["Wallet Received", order?.walletReceived],
              ].map(([dt, dd]) => (
                <React.Fragment key={dt}>
                  <dt className="text-gray-600">{dt}</dt>
                  <dd className="">
                    {dd} {dt === "Wallet Received" && <Copy />}
                  </dd>
                </React.Fragment>
              ))}
            </dl>
          </section>

          <section className="flex flex-col gap-6">
            <p className="text-[24px] font-quicksand-bold">Payout Details</p>
            <dl className="grid grid-cols-2 gap-y-6">
              {[
                ["Bank Name", order?.bankName],
                ["Account Number", order?.accountNumber],
                ["Account Name", order?.accountHolder],
              ].map(([dt, dd]) => (
                <React.Fragment key={dt}>
                  <dt className="text-gray-600">{dt}</dt>
                  <dd className="flex items-center">
                    {dd} {dt === "Account Number" && <Copy />}
                  </dd>
                </React.Fragment>
              ))}
            </dl>
          </section>
        </div>
        {/* User Info */}
        <div className="bg-[#F4F6FA] rounded-xl p-6 space-y-8">
          <section className="flex flex-col gap-6">
            <p className="text-[24px] font-quicksand-bold">User Info</p>
            <dl className="grid grid-cols-2 gap-y-6">
              {[
                ["User Full Name", order?.userName],
                ["KYC Status", order?.kycStatus],
                ["Total Orders", order?.totalOrders.toString()],
                ["Email", order?.userEmail],
                ["Phone Number", order?.userPhone],
                ["User ID", order?.userId],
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
        <p className="text-xl font-quicksand-Semibold mb-4">
          Attach Message (optional)
        </p>
        <div className="border border-gray-200 rounded-lg p-2">
          <RichTextToolbar
            onToggleBold={() => editor!.chain().focus().toggleBold().run()}
            onToggleItalic={() => editor!.chain().focus().toggleItalic().run()}
            // onToggleUnderline={() =>
            //   editor!.chain().focus().toggleUnderline().run()
            // }
            // onSetTextAlign={(align) =>
            //   editor!.chain().focus().setTextAlign(align).run()
            // }
            onToggleOrderedList={() => editor!.chain().focus().toggleOrderedList().run()}
            onToggleBulletList={() => editor!.chain().focus().toggleBulletList().run()}
            // onInsertImage={() => {
            //   const url = prompt("Image URL");
            //   if (url) editor!.chain().focus().setImage({ src: url }).run();
            // }}
            onInsertLink={() => {
              const url = prompt("Link URL");
              if (url)
                editor!
                  .chain()
                  .focus()
                  .extendMarkRange("link")
                  // .setLink({ href: url })
                  .run();
            } } onToggleUnderline={function (): void {
              throw new Error("Function not implemented.");
            } } onSetTextAlign={function (align: "left" | "center" | "right" | "justify"): void {
              throw new Error("Function not implemented.");
            } } onInsertImage={function (): void {
              throw new Error("Function not implemented.");
            } } onInsertEmoji={function (): void {
              throw new Error("Function not implemented.");
            } }          />
          <EditorContent editor={editor} className="min-h-[300px]" />
        </div>
      </div>

      {/* Image Upload */}
      <div className="px-6">
        <p className="text-xl font-quicksand-Semibold mb-4">Image</p>
        <div
          {...getRootProps()}
          className={`border-2 py-30 border-dashed rounded-lg p-8 flex flex-col items-center gap-3 text-center cursor-pointer ${
            isDragActive ? "border-blue-400 bg-blue-50" : "border-gray-200"
          }`}
        >
            <input
    {...getInputProps()}
    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
  />
          <UploadCloud />
          <p className="text-[#A0A4A8] text-2xl">Upload Image</p>
          <p className="text-[#A0A4A8] text-sm">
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
      <div className="flex justify-end items-center px-6 py-4">
        <button className="flex items-center justify-center space-x-2 w-[200px] h-[60px] border border-primary-2 text-primary-2 rounded-lg hover:bg-indigo-50">
          <span>Cancel</span>
        </button>
        <div className="p-6 flex justify-end">
          <button className="bg-primary-2 text-white w-[200px] h-[60px] rounded-l-[8px] hover:bg-primary-2">
            Update Status
          </button>
          <button className="w-[60px] h-[60px] bg-[#060D8F] rounded-r-[8px] flex items-center justify-center">
            <CheveronDown />
          </button>
        </div>
      </div>
    </div>
  );
}
