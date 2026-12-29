import React, { useRef, useState } from "react";
import axios from "axios";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Image from "@tiptap/extension-image";
import {
    Bold,
    Italic,
    Strikethrough,
    Heading2,
    Heading3,
    List,
    ListOrdered,
    Quote,
    Undo2,
    Redo2,
    ImagePlus,
    Loader2,
} from "lucide-react";

function ToolbarButton({ onClick, active, disabled, label, children }) {
    return (
        <button
            type="button"
            title={label}
            aria-label={label}
            onClick={onClick}
            disabled={disabled}
            className={`flex h-9 w-9 items-center justify-center rounded-lg transition disabled:opacity-30 ${
                active
                    ? "bg-heading text-white"
                    : "text-text hover:bg-[#F3EFE6] hover:text-accent"
            }`}
        >
            {children}
        </button>
    );
}

export default function RichTextEditor({
    value,
    onChange,
    placeholder = "Write your blog content...",
    uploadUrl = "/admin/blogs/upload-image",
}) {
    const fileInput = useRef(null);
    const [uploading, setUploading] = useState(false);
    const [uploadError, setUploadError] = useState("");

    const editor = useEditor({
        extensions: [
            StarterKit.configure({ heading: { levels: [2, 3] } }),
            Placeholder.configure({ placeholder }),
            Image,
        ],
        content: value || "",
        editorProps: {
            attributes: {
                class: "blog-editor min-h-[320px] px-4 py-4 leading-7 text-heading outline-none",
            },
        },
        onUpdate: ({ editor }) => {
            onChange(editor.isEmpty ? "" : editor.getHTML());
        },
    });

    if (!editor) return null;

    const chain = () => editor.chain().focus();

    // =========================================================
    // IMAGE UPLOAD
    // =========================================================

   const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    e.target.value = ""; // allow picking the same file again

    if (!file) return;

    setUploadError("");

    if (file.size > 4 * 1024 * 1024) {
        setUploadError("Image must be smaller than 4 MB.");
        return;
    }

    const formData = new FormData();
    formData.append("image", file);

    try {
        setUploading(true);

        const { data } = await axios.post(uploadUrl, formData, {
            headers: {
                Accept: "application/json",
                "X-Requested-With": "XMLHttpRequest",
            },
            withCredentials: true,
        });

        chain()
            .setImage({
                src: data.url,
                alt: file.name.replace(/\.[^.]+$/, ""),
            })
            .run();
    } catch (err) {
        const status = err.response?.status;
        const message =
            err.response?.data?.errors?.image?.[0] ||
            err.response?.data?.message ||
            err.message;

        console.error("Upload error:", err.response || err);
        setUploadError(`Upload failed (${status ?? "no response"}): ${message}`);
    } finally {
        setUploading(false);
    }
};

    return (
        <div className="mt-2 overflow-hidden rounded-xl border border-secondary transition focus-within:border-accent">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center gap-1 border-b border-secondary bg-background p-2">
                <ToolbarButton label="Bold" active={editor.isActive("bold")} onClick={() => chain().toggleBold().run()}>
                    <Bold size={16} />
                </ToolbarButton>
                <ToolbarButton label="Italic" active={editor.isActive("italic")} onClick={() => chain().toggleItalic().run()}>
                    <Italic size={16} />
                </ToolbarButton>
                <ToolbarButton label="Strikethrough" active={editor.isActive("strike")} onClick={() => chain().toggleStrike().run()}>
                    <Strikethrough size={16} />
                </ToolbarButton>

                <span className="mx-1 h-5 w-px bg-secondary" />

                <ToolbarButton label="Heading 2" active={editor.isActive("heading", { level: 2 })} onClick={() => chain().toggleHeading({ level: 2 }).run()}>
                    <Heading2 size={16} />
                </ToolbarButton>
                <ToolbarButton label="Heading 3" active={editor.isActive("heading", { level: 3 })} onClick={() => chain().toggleHeading({ level: 3 }).run()}>
                    <Heading3 size={16} />
                </ToolbarButton>

                <span className="mx-1 h-5 w-px bg-secondary" />

                <ToolbarButton label="Bullet list" active={editor.isActive("bulletList")} onClick={() => chain().toggleBulletList().run()}>
                    <List size={16} />
                </ToolbarButton>
                <ToolbarButton label="Numbered list" active={editor.isActive("orderedList")} onClick={() => chain().toggleOrderedList().run()}>
                    <ListOrdered size={16} />
                </ToolbarButton>
                <ToolbarButton label="Quote" active={editor.isActive("blockquote")} onClick={() => chain().toggleBlockquote().run()}>
                    <Quote size={16} />
                </ToolbarButton>

                <span className="mx-1 h-5 w-px bg-secondary" />

                <ToolbarButton
                    label="Insert image"
                    disabled={uploading}
                    onClick={() => fileInput.current?.click()}
                >
                    {uploading ? (
                        <Loader2 size={16} className="animate-spin" />
                    ) : (
                        <ImagePlus size={16} />
                    )}
                </ToolbarButton>

                <span className="mx-1 h-5 w-px bg-secondary" />

                <ToolbarButton label="Undo" disabled={!editor.can().undo()} onClick={() => chain().undo().run()}>
                    <Undo2 size={16} />
                </ToolbarButton>
                <ToolbarButton label="Redo" disabled={!editor.can().redo()} onClick={() => chain().redo().run()}>
                    <Redo2 size={16} />
                </ToolbarButton>

                <input
                    ref={fileInput}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    className="hidden"
                    onChange={handleImageUpload}
                />
            </div>

            <EditorContent editor={editor} />

            {uploadError && (
                <p className="border-t border-secondary px-4 py-2 text-sm text-red-500">
                    {uploadError}
                </p>
            )}
        </div>
    );
}