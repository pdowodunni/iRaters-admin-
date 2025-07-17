import React from "react";
import {
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  ListOrdered,
  List,
  ImageIcon,
  Link2,
} from "lucide-react";

function ToolbarButton({
  onClick,
  title,
  active,
  children,
}: {
  onClick: () => void;
  title: string;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={`p-1 rounded hover:bg-gray-100 ${
        active ? "bg-blue-100 text-blue-600" : ""
      }`}
    >
      {children}
    </button>
  );
}


interface RichTextToolbarProps {
  onToggleBold: () => void;
  onToggleItalic: () => void;
  onToggleUnderline: () => void;
  onSetTextAlign: (align: "left" | "center" | "right" | "justify") => void;
  onToggleOrderedList: () => void;
  onToggleBulletList: () => void;
  // onInsertImage: () => void;
  onInsertLink: () => void;
  // onInsertEmoji: () => void;
  activeFormats: {
    bold: boolean;
    italic: boolean;
    underline: boolean;
    align: "left" | "center" | "right" | "justify";
    orderedList: boolean;
    bulletList: boolean;
  };
}

export function RichTextToolbar({
  onToggleBold,
  onToggleItalic,
  onToggleUnderline,
  onSetTextAlign,
  onToggleOrderedList,
  onToggleBulletList,
  // onInsertImage,
  onInsertLink,
  // onInsertEmoji,
  activeFormats,
}: RichTextToolbarProps) {
  return (
    <div className="flex flex-wrap items-center space-x-3 border-b border-gray-200 py-2 mb-4">
      <ToolbarButton onClick={onToggleBold} title="Bold" active={activeFormats.bold}>
        <Bold size={20} />
      </ToolbarButton>
      <ToolbarButton onClick={onToggleItalic} title="Italic" active={activeFormats.italic}>
        <Italic size={20} />
      </ToolbarButton>
      <ToolbarButton onClick={onToggleUnderline} title="Underline" active={activeFormats.underline}>
        <Underline size={20} />
      </ToolbarButton>

      <Divider />

      <ToolbarButton
        onClick={() => onSetTextAlign("left")}
        title="Align Left"
        active={activeFormats.align === "left"}
      >
        <AlignLeft size={20} />
      </ToolbarButton>
      <ToolbarButton
        onClick={() => onSetTextAlign("center")}
        title="Align Center"
        active={activeFormats.align === "center"}
      >
        <AlignCenter size={20} />
      </ToolbarButton>
      <ToolbarButton
        onClick={() => onSetTextAlign("right")}
        title="Align Right"
        active={activeFormats.align === "right"}
      >
        <AlignRight size={20} />
      </ToolbarButton>
      <ToolbarButton
        onClick={() => onSetTextAlign("justify")}
        title="Justify"
        active={activeFormats.align === "justify"}
      >
        <AlignJustify size={20} />
      </ToolbarButton>

      <Divider />

      <ToolbarButton onClick={onToggleOrderedList} title="Numbered List" active={activeFormats.orderedList}>
        <ListOrdered size={20} />
      </ToolbarButton>
      <ToolbarButton onClick={onToggleBulletList} title="Bullet List" active={activeFormats.bulletList}>
        <List size={20} />
      </ToolbarButton>

      <Divider />

      {/* <ToolbarButton onClick={onInsertImage} title="Insert Image">
        <ImageIcon size={20} />
      </ToolbarButton> */}
      <ToolbarButton onClick={onInsertLink} title="Insert Link">
        <Link2 size={20} />
      </ToolbarButton>
    </div>
  );
}

function Divider() {
  return <div className="w-px h-6 bg-gray-300" />;
}

