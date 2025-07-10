'use client';

import { Block, PartialBlock } from "@blocknote/core";
import { useCreateBlockNote } from "@blocknote/react";
import "@blocknote/core/fonts/inter.css";
import "@blocknote/mantine/style.css";
import { useEffect, useRef } from "react";
import { BlockNoteView } from "@blocknote/mantine";

type Props = {
  content: string; // stringified JSON
  setContent: (val: string) => void;
  editable?: boolean;
};

export default function WYSIWYGEditor({
  content,
  setContent,
  editable = true,
}: Props) {
  // Parse initial content for BlockNote (must be array of Block or PartialBlock)
  let initialContent: PartialBlock[] = [
    { type: "paragraph", content: "Write your article here..." },
  ];
  try {
    if (content && content !== "" && content !== "null") {
      // Accept both stringified JSON or plain text fallback
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed)) {
        initialContent = parsed;
      }
    }
  } catch {
    // fallback: treat as plain text paragraph
    initialContent = [{ type: "paragraph", content }];
  }

  const editor = useCreateBlockNote({
    initialContent,
  });

  const hasSetFetchedContent = useRef(false);

  // Save JSON on every change
  useEffect(() => {
    // Only set fetched content ONCE, when content is loaded from API
    if (content && !hasSetFetchedContent.current) {
      try {
        const parsed = JSON.parse(content);
        if (Array.isArray(parsed)) {
          editor.replaceBlocks(editor.document, parsed);
          hasSetFetchedContent.current = true;
        }
      } catch {}
    }
    // eslint-disable-next-line
  }, [content, editor]);

  return (
    <div className="blocknote-wysiwyg">
      <BlockNoteView
        editor={editor}
        editable={editable}
        onChange={() => {
          // Always update as stringified JSON array
          setContent(JSON.stringify(editor.document));
        }}
      />
    </div>
  );
}
