// src/pages/dashboard/OrderReviewPage.tsx
import React, { useState, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDropzone } from "react-dropzone";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import BulletList from '@tiptap/extension-bullet-list';
import OrderedList from '@tiptap/extension-ordered-list';
import ListItem from "@tiptap/extension-list-item";
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link'
import { type OrderDetails } from "../../types/dashboard-types";
import { CheveronDown, Copy, UploadCloud } from "../../assets/icons";
import { RichTextToolbar } from "../../components/text-editor-toolbar";
import UpdateStatusButton from "../../components/shared/status-dropdown";
import { useAlert } from "../../contexts/alert-context";

export default function OrderReviewPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const {show} = useAlert()

  // GET ALL THE ORDER DETAILS
  const order = location.state as OrderDetails;

  // IF THE DETAILS IS NOT FOUND, GO BACK TO THE ORDER TABLE 
  if (!order) {
    navigate(-1);
    return null;
  }

    const copyToClipboard = (text: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text).catch(() => {
      show("Failed to copy content!", "error")
    });
  };

  // FORMAT DATE, PROLLY NOT NECCESSARY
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


  const editor = useEditor({ extensions: [
        StarterKit.configure({
      bulletList: false,
      orderedList: false,
    }),
    Underline,
    TextAlign.configure({
      types: ['heading', 'paragraph'],
    }),
    BulletList,
    OrderedList,
    ListItem,
    Image,
    Link.configure({
    openOnClick: true,
    autolink: true,
    linkOnPaste: true,
    HTMLAttributes: {
      class: 'text-blue-600 underline',
    },
  }),
  ],
  content: "",
  editorProps: {
      attributes: {
        class:
          "prose-sm focus:outline-none relative w-full h-full min-h-[300px] p-2 pt-0 text-gray-800",
      },
    }, });

  // FILE DRAG AND DROP SETUP, MODIFY AS NEEDED 
  const [files, setFiles] = useState<File[]>([]);
  const onDrop = useCallback((accepted: File[]) => setFiles(accepted), []);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [], "application/pdf": [] }, // TYPE OF FILES ALLOWED 
    maxSize: 5 * 1024 * 1024, // SIZE, 5MB
  });

    const handleStatusSelect = (value: string)=>{
    // THE ACTION (PROLLY AN ENDPOINT OR SOMETHING) HERE, EVERYWHERE GOOD
    console.log(value)
  }

  return (
    <div className="space-y-10 w-full details-wrapper">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 px-4 md:px-12 py-6 border-b-[2px] border-[#EAECF0]">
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
      <div className="grid xl:grid-cols-2 gap-6 px-1 md:px-6">
        <div className="bg-[#F4F6FA] rounded-xl p-3 md:p-6 space-y-10">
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
                  <dd className="flex items-center gap-1">
                  {dd}
                  {dt === "Wallet Received" && (
                    <button
                      type="button"
                      onClick={() => {copyToClipboard(String(dd))
                        show("Wallet Address Copied!", "success");
                      }}
                      aria-label="Copy wallet address"
                      className="p-1 hover:text-primary-2 cursor-pointer"
                    >
                      <Copy />
                    </button>
                  )}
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
                  <dd className="flex items-center gap-1">
                  {dd}
                  {dt === "Account Number" && (
                    <button
                      type="button"
                      onClick={() => {
                        show("Account Number Copied!", "success")
                        copyToClipboard(String(dd))}}
                      aria-label="Copy account number"
                      className="p-1 hover:text-primary-2 cursor-pointer"
                    >
                      <Copy />
                    </button>
                  )}
                </dd>
                </React.Fragment>
              ))}
            </dl>
          </section>
        </div>
        {/* User Info */}
        <div className="bg-[#F4F6FA] rounded-xl p-3 md:p-6 space-y-8">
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
      <div className="px-3 md:px-6">
        <p className="text-xl font-quicksand-Semibold mb-4">
          Attach Message (optional)
        </p>
        <div className="border relative border-gray-200 rounded-lg p-2">
          <RichTextToolbar
        onToggleBold={() => editor!.chain().focus().toggleBold().run()}
        onToggleItalic={() => editor!.chain().focus().toggleItalic().run()}
        onToggleUnderline={() => editor!.chain().focus().toggleUnderline().run()}
        onSetTextAlign={(align) => editor!.chain().focus().setTextAlign(align).run()}
        onToggleOrderedList={() => editor!.chain().focus().toggleOrderedList().run()}
        onToggleBulletList={() => editor!.chain().focus().toggleBulletList().run()}
        // onInsertImage={() => {
        //   const url = window.prompt("Enter image URL");
        //   if (url) {
        //     editor!.chain().focus().setImage({ src: url }).run();
        //   }
        // }}
        onInsertLink={() => {
          const url = window.prompt("Enter link URL");
          if (url) {
            editor!.chain().focus().setLink({ href: url }).run();
          }
        }}
        // onInsertEmoji={() => {
        //   editor!.chain().focus().insertContent("😊").run();
        // }}
        activeFormats={{
          bold: editor!.isActive("bold"),
          italic: editor!.isActive("italic"),
          underline: editor!.isActive("underline"),
          align:
            (["left", "center", "right", "justify"].find((a) => editor!.isActive({ textAlign: a })) as
              | "left"
              | "center"
              | "right"
              | "justify") || "left",
          orderedList: editor!.isActive("orderedList"),
          bulletList: editor!.isActive("bulletList"),
        }}
      />
          <EditorContent editor={editor} className="min-h-[300px] relative" />
        </div>
      </div>

      {/* Image Upload */}
      <div className="px-3 md:px-6">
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
            Supported format: jpeg, png, pdf. Max file size: 5 MB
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
      <div className="flex flex-col sm:flex-row justify-end items-end sm:items-center px-3 md:px-6 py-4 gap-2">
        <button className="flex items-center justify-center space-x-2 w-[200px] h-[60px] border border-primary-2 text-primary-2 rounded-lg hover:bg-indigo-50">
          <span>Cancel</span>
        </button>
        <div className="flex justify-end">
                  <UpdateStatusButton label="Update Status"
                  onSelect={handleStatusSelect}
                  actions={[
                    { label: "Approve", value: "approve" },
                    { label: "Reject", value: "reject" },
                  ]}/>
        </div>
      </div>
    </div>
  );
}
