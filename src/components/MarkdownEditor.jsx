import { useRef, useState } from "react";
import PropTypes from "prop-types";
import {
  Bold,
  Code,
  Heading1,
  Image,
  Italic,
  Link,
  List,
  ListChecks,
  ListOrdered,
  Minus,
  Quote,
  Strikethrough,
  Table,
} from "lucide-react";
import MarkdownPreview from "./MarkdownPreview";

const TOOLBAR_ACTIONS = [
  { label: "Heading", icon: Heading1, before: "### ", placeholder: "Heading" },
  { label: "Bold", icon: Bold, before: "**", after: "**", placeholder: "bold text" },
  { label: "Italic", icon: Italic, before: "_", after: "_", placeholder: "italic text" },
  {
    label: "Strikethrough",
    icon: Strikethrough,
    before: "~~",
    after: "~~",
    placeholder: "strikethrough",
  },
  { label: "Quote", icon: Quote, before: "> ", placeholder: "quote", block: true },
  { label: "Inline code", icon: Code, before: "`", after: "`", placeholder: "code" },
  {
    label: "Code block",
    icon: Code,
    before: "```text\n",
    after: "\n```",
    placeholder: "code",
  },
  {
    label: "Link",
    icon: Link,
    before: "[",
    after: "](https://example.com)",
    placeholder: "link text",
  },
  {
    label: "Image",
    icon: Image,
    before: "![",
    after: "](https://example.com/image.png)",
    placeholder: "alt text",
  },
  { label: "Bulleted list", icon: List, before: "- ", placeholder: "item", block: true },
  {
    label: "Numbered list",
    icon: ListOrdered,
    before: "1. ",
    placeholder: "item",
    block: true,
  },
  {
    label: "Task list",
    icon: ListChecks,
    before: "- [ ] ",
    placeholder: "task",
    block: true,
  },
  {
    label: "Table",
    icon: Table,
    before:
      "| Column 1 | Column 2 |\n| --- | --- |\n| Cell 1 | Cell 2 |\n",
    placeholder: "",
  },
  { label: "Horizontal rule", icon: Minus, before: "\n---\n", placeholder: "" },
];

const MarkdownEditor = ({ value, onChange }) => {
  const [mode, setMode] = useState("write");
  const textareaRef = useRef(null);

  const applyAction = (action) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = value.slice(start, end);
    const text = selectedText || action.placeholder;
    let insertedText;

    if (action.block) {
      insertedText = text
        .split("\n")
        .map((line) => `${action.before}${line}`)
        .join("\n");
    } else {
      insertedText = `${action.before}${text}${action.after || ""}`;
    }

    const nextValue =
      value.slice(0, start) + insertedText + value.slice(end);
    onChange(nextValue);

    requestAnimationFrame(() => {
      textarea.focus();
      textarea.setSelectionRange(
        start + action.before.length,
        start + insertedText.length - (action.after?.length || 0)
      );
    });
  };

  return (
    <div className="w-full">
      {mode === "write" && (
        <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 px-2 py-2 dark:border-slate-700">
          {TOOLBAR_ACTIONS.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.label}
                type="button"
                title={action.label}
                aria-label={action.label}
                onClick={() => applyAction(action)}
                className="rounded p-2 text-slate-600 transition hover:bg-slate-100 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-400"
              >
                <Icon size={18} />
              </button>
            );
          })}
        </div>
      )}

      <div className="flex border-b border-slate-200 dark:border-slate-700">
        <button
          type="button"
          onClick={() => setMode("write")}
          className={`px-4 py-2 text-sm font-medium ${
            mode === "write"
              ? "border-b-2 border-blue-600 text-blue-600 dark:text-blue-400"
              : "text-slate-500 dark:text-slate-400"
          }`}
        >
          Write
        </button>
        <button
          type="button"
          onClick={() => setMode("preview")}
          className={`px-4 py-2 text-sm font-medium ${
            mode === "preview"
              ? "border-b-2 border-blue-600 text-blue-600 dark:text-blue-400"
              : "text-slate-500 dark:text-slate-400"
          }`}
        >
          Preview
        </button>
      </div>

      {mode === "write" ? (
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Write markdown here..."
          className="min-h-[430px] w-full resize-y bg-transparent p-4 text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100"
          spellCheck="true"
        />
      ) : (
        <div className="min-h-[430px] p-4">
          <MarkdownPreview content={value} />
        </div>
      )}
    </div>
  );
};

MarkdownEditor.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default MarkdownEditor;
