'use client';

import "@blocknote/core/fonts/inter.css";
import { BlockNoteView } from "@blocknote/mantine";
import "@blocknote/mantine/style.css";
import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteEditor, PartialBlock } from "@blocknote/core";
import { useEffect, useRef } from "react";

interface WYSIWYGEditorProps {
  content: string;
  setContent: (content: string) => void;
}

export default function WYSIWYGEditor({ content, setContent }: WYSIWYGEditorProps) {
  const editor: BlockNoteEditor = useCreateBlockNote({
    uploadFile: async (file: File) => {
      const body = new FormData();
      body.append("file", file);
      const response = await fetch("/api/upload", { method: "POST", body });
      if (!response.ok) throw new Error("Failed to upload file.");
      const json = await response.json();
      return json.url;
    },
  });

  // Store the last content to avoid unnecessary updates
  const lastContentRef = useRef<string>(content);

  const onEditorContentChange = async () => {
    try {
      // @ts-ignore - Replace with proper typing if possible
      const markdown: string = await editor.blocksToMarkdownLossy(editor.topLevelBlocks);
      console.log('1232: ', markdown)
      if (markdown !== lastContentRef.current) {
        lastContentRef.current = markdown;
        setContent(markdown);
      }
    } catch (error) {
      console.error("Error converting blocks to Markdown:", error);
    }
  };

  useEffect(() => {
    const loadInitialContent = async () => {
      if (content && editor && content !== lastContentRef.current) {
        try {
          // @ts-ignore - Replace with proper typing if possible
          const blocks: PartialBlock[] = await editor.markdownToBlocks(content);
          editor.replaceBlocks(editor.topLevelBlocks, blocks);
          lastContentRef.current = content;
        } catch (error) {
          console.error("Error loading initial content:", error);
        }
      }
    };
    loadInitialContent();
  }, [content, editor]);

  return (
    <BlockNoteView
      editor={editor}
      theme="light"
      onChange={onEditorContentChange}
    />
  );
}