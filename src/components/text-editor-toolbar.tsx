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

interface RichTextToolbarProps {
  onToggleBold: () => void;
  onToggleItalic: () => void;
  onToggleUnderline: () => void;
  onSetTextAlign: (align: "left" | "center" | "right" | "justify") => void;
  onToggleOrderedList: () => void;
  onToggleBulletList: () => void;
  onInsertImage: () => void;
  onInsertLink: () => void;
  onInsertEmoji: () => void;
}

export function RichTextToolbar({
  onToggleBold,
  onToggleItalic,
  onToggleUnderline,
  onSetTextAlign,
  onToggleOrderedList,
  onToggleBulletList,
  onInsertImage,
  onInsertLink,
  onInsertEmoji,
}: RichTextToolbarProps) {
  return (
    <div className="flex items-center space-x-6 border-b border-gray-200 py-2 mb-4">
      <button onClick={onToggleBold} title="Bold">
        <Bold size={20} />
      </button>
      <button onClick={onToggleItalic} title="Italic">
        <Italic size={20} />
      </button>
      <button onClick={onToggleUnderline} title="Underline">
        <Underline size={20} />
      </button>
      <div className="w-px h-6 bg-gray-300" />
      <button onClick={() => onSetTextAlign("left")} title="Align Left">
        <AlignLeft size={20} />
      </button>
      <button onClick={() => onSetTextAlign("center")} title="Align Center">
        <AlignCenter size={20} />
      </button>
      <button onClick={() => onSetTextAlign("right")} title="Align Right">
        <AlignRight size={20} />
      </button>
      <button onClick={() => onSetTextAlign("justify")} title="Justify">
        <AlignJustify size={20} />
      </button>
      <div className="w-px h-6 bg-gray-300" />
      <button onClick={onToggleOrderedList} title="Numbered List">
        <ListOrdered size={20} />
      </button>
      <button onClick={onToggleBulletList} title="Bullet List">
        <List size={20} />
      </button>
      <div className="w-px h-6 bg-gray-300" />
      <button onClick={onInsertImage} title="Insert Image">
        <ImageIcon size={20} />
      </button>
      <button onClick={onInsertLink} title="Insert Link">
        <Link2 size={20} />
      </button>
    </div>
  );
}
