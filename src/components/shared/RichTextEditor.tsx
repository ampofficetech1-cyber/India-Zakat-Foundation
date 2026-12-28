// portal/src/components/shared/RichTextEditor.tsx
"use client";

import { EditorContent, useEditor, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TextAlign from "@tiptap/extension-text-align";
import {
    AlignCenter,
    AlignLeft,
    AlignRight,
    Bold,
    Heading2,
    Heading3,
    Italic,
    Link2,
    List,
    ListOrdered,
    Pilcrow,
    Quote,
    Redo2,
    RemoveFormatting,
    Strikethrough,
    Underline,
    Undo2,
} from "lucide-react";
import { cn } from "@/lib/utils";

type RichTextEditorProps = {
    id?: string;
    value: string;
    onChange: (html: string) => void;
    invalid?: boolean;
};

const CONTENT_CLASS = [
    "min-h-[240px] px-5 py-4 text-body leading-relaxed text-foreground outline-none",
    "[&_p]:my-2 [&_h2]:mb-2 [&_h2]:mt-4 [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:mb-2 [&_h3]:mt-3 [&_h3]:text-lg [&_h3]:font-semibold",
    "[&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-6",
    "[&_blockquote]:my-3 [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:pl-4 [&_blockquote]:italic",
    "[&_a]:text-success [&_a]:underline",
].join(" ");

function ToolbarButton({
    label,
    onClick,
    active,
    disabled,
    children,
}: {
    label: string;
    onClick: () => void;
    active?: boolean;
    disabled?: boolean;
    children: React.ReactNode;
}) {
    return (
        <button
            type="button"
            title={label}
            aria-label={label}
            aria-pressed={active}
            disabled={disabled}
            onMouseDown={(e) => e.preventDefault()}
            onClick={onClick}
            className={cn(
                "flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-40",
                active && "bg-primary/15 text-foreground"
            )}
        >
            {children}
        </button>
    );
}

const Divider = () => <span className="mx-1.5 h-6 w-px bg-border" />;

function Toolbar({ editor }: { editor: Editor }) {
    const chain = () => editor.chain().focus();

    const setLink = () => {
        const previous = editor.getAttributes("link").href as string | undefined;
        const url = window.prompt("Enter URL", previous ?? "https://");
        if (url === null) return;
        if (url === "") {
            chain().extendMarkRange("link").unsetLink().run();
            return;
        }
        chain().extendMarkRange("link").setLink({ href: url }).run();
    };

    return (
        <div className="flex flex-wrap items-center gap-0.5 border-b bg-muted/70 px-3 py-2">
            <ToolbarButton label="Undo" onClick={() => chain().undo().run()} disabled={!editor.can().undo()}>
                <Undo2 className="size-4" />
            </ToolbarButton>
            <ToolbarButton label="Redo" onClick={() => chain().redo().run()} disabled={!editor.can().redo()}>
                <Redo2 className="size-4" />
            </ToolbarButton>
            <Divider />
            <ToolbarButton label="Bold" onClick={() => chain().toggleBold().run()} active={editor.isActive("bold")}>
                <Bold className="size-4" />
            </ToolbarButton>
            <ToolbarButton label="Italic" onClick={() => chain().toggleItalic().run()} active={editor.isActive("italic")}>
                <Italic className="size-4" />
            </ToolbarButton>
            <ToolbarButton label="Underline" onClick={() => chain().toggleUnderline().run()} active={editor.isActive("underline")}>
                <Underline className="size-4" />
            </ToolbarButton>
            <ToolbarButton label="Strikethrough" onClick={() => chain().toggleStrike().run()} active={editor.isActive("strike")}>
                <Strikethrough className="size-4" />
            </ToolbarButton>
            <Divider />
            <ToolbarButton label="Paragraph" onClick={() => chain().setParagraph().run()} active={editor.isActive("paragraph")}>
                <Pilcrow className="size-4" />
            </ToolbarButton>
            <ToolbarButton
                label="Heading 2"
                onClick={() => chain().toggleHeading({ level: 2 }).run()}
                active={editor.isActive("heading", { level: 2 })}
            >
                <Heading2 className="size-4" />
            </ToolbarButton>
            <ToolbarButton
                label="Heading 3"
                onClick={() => chain().toggleHeading({ level: 3 }).run()}
                active={editor.isActive("heading", { level: 3 })}
            >
                <Heading3 className="size-4" />
            </ToolbarButton>
            <ToolbarButton label="Quote" onClick={() => chain().toggleBlockquote().run()} active={editor.isActive("blockquote")}>
                <Quote className="size-4" />
            </ToolbarButton>
            <Divider />
            <ToolbarButton label="Bullet list" onClick={() => chain().toggleBulletList().run()} active={editor.isActive("bulletList")}>
                <List className="size-4" />
            </ToolbarButton>
            <ToolbarButton
                label="Numbered list"
                onClick={() => chain().toggleOrderedList().run()}
                active={editor.isActive("orderedList")}
            >
                <ListOrdered className="size-4" />
            </ToolbarButton>
            <Divider />
            <ToolbarButton
                label="Align left"
                onClick={() => chain().setTextAlign("left").run()}
                active={editor.isActive({ textAlign: "left" })}
            >
                <AlignLeft className="size-4" />
            </ToolbarButton>
            <ToolbarButton
                label="Align center"
                onClick={() => chain().setTextAlign("center").run()}
                active={editor.isActive({ textAlign: "center" })}
            >
                <AlignCenter className="size-4" />
            </ToolbarButton>
            <ToolbarButton
                label="Align right"
                onClick={() => chain().setTextAlign("right").run()}
                active={editor.isActive({ textAlign: "right" })}
            >
                <AlignRight className="size-4" />
            </ToolbarButton>
            <Divider />
            <ToolbarButton label="Link" onClick={setLink} active={editor.isActive("link")}>
                <Link2 className="size-4" />
            </ToolbarButton>
            <ToolbarButton label="Clear formatting" onClick={() => chain().unsetAllMarks().clearNodes().run()}>
                <RemoveFormatting className="size-4" />
            </ToolbarButton>
        </div>
    );
}

export function RichTextEditor({ id, value, onChange, invalid }: RichTextEditorProps) {
    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                heading: { levels: [2, 3] },
                link: { openOnClick: false, autolink: true },
            }),
            TextAlign.configure({ types: ["heading", "paragraph"] }),
        ],
        content: value,
        immediatelyRender: false,
        shouldRerenderOnTransaction: true,
        editorProps: {
            attributes: { class: CONTENT_CLASS, ...(id ? { id } : {}) },
        },
        onUpdate: ({ editor }) => onChange(editor.isEmpty ? "" : editor.getHTML()),
    });

    return (
        <div
            className={cn(
                "overflow-hidden rounded-xl border bg-card transition-shadow focus-within:ring-2 focus-within:ring-ring/30",
                invalid && "border-destructive"
            )}
        >
            {editor ? (
                <>
                    <Toolbar editor={editor} />
                    <EditorContent editor={editor} />
                </>
            ) : (
                <div className="h-[294px] animate-pulse bg-muted" />
            )}
        </div>
    );
}