import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import {
  FORMAT_TEXT_COMMAND,
  FORMAT_ELEMENT_COMMAND,
  UNDO_COMMAND,
  REDO_COMMAND,
  $getSelection,
  $isRangeSelection,
  $createParagraphNode,
} from 'lexical';
import {
  INSERT_TABLE_COMMAND
} from '@lexical/table';
import {
  INSERT_ORDERED_LIST_COMMAND,
  INSERT_UNORDERED_LIST_COMMAND,
} from '@lexical/list';
import {
  TOGGLE_LINK_COMMAND,
  $isLinkNode,
} from '@lexical/link';
import {
  $createHeadingNode,
  $createQuoteNode,
  HeadingTagType,
} from '@lexical/rich-text';
import {
  $setBlocksType,
} from '@lexical/selection';
import { useCallback, useEffect, useState } from 'react';

interface ToolbarPluginProps {
  isSourceMode: boolean;
  onToggleSource: () => void;
}

export function ToolbarPlugin({ isSourceMode, onToggleSource }: ToolbarPluginProps) {
  const [editor] = useLexicalComposerContext();
  const [isLink, setIsLink] = useState(false);

  const updateToolbar = useCallback(() => {
    const selection = $getSelection();
    if ($isRangeSelection(selection)) {
      // Update link state
      const node = selection.getNodes()[0];
      const parent = node?.getParent();
      if ($isLinkNode(parent) || $isLinkNode(node)) {
        setIsLink(true);
      } else {
        setIsLink(false);
      }
    }
  }, []);

  useEffect(() => {
    return editor.registerUpdateListener(({ editorState }) => {
      editorState.read(() => {
        updateToolbar();
      });
    });
  }, [editor, updateToolbar]);

  const formatText = useCallback((command: any) => {
    editor.dispatchCommand(FORMAT_TEXT_COMMAND, command);
  }, [editor]);

  const insertTable = () => {
    editor.dispatchCommand(INSERT_TABLE_COMMAND, { columns: '3', rows: '3' });
  };

  const formatHeading = (headingSize: HeadingTagType) => {
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        $setBlocksType(selection, () => $createHeadingNode(headingSize));
      }
    });
  };

  const formatParagraph = () => {
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        $setBlocksType(selection, () => $createParagraphNode());
      }
    });
  };

  const formatQuote = () => {
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        $setBlocksType(selection, () => $createQuoteNode());
      }
    });
  };

  const insertLink = useCallback(() => {
    if (!isLink) {
      const url = window.prompt('Enter URL:', 'https://');
      if (url) {
        editor.dispatchCommand(TOGGLE_LINK_COMMAND, url);
      }
    } else {
      editor.dispatchCommand(TOGGLE_LINK_COMMAND, null);
    }
  }, [editor, isLink]);

  return (
    <div className="flex flex-wrap items-center gap-2 mb-4 p-2 border-b border-gray-200 bg-gray-50 rounded-t-lg">
      <button
        onClick={() => editor.dispatchCommand(UNDO_COMMAND, undefined)}
        className="px-2 py-1 hover:bg-gray-200 rounded transition-colors disabled:opacity-30"
        title="Undo"
        disabled={isSourceMode}
      >
        ⟲
      </button>
      <button
        onClick={() => editor.dispatchCommand(REDO_COMMAND, undefined)}
        className="px-2 py-1 hover:bg-gray-200 rounded transition-colors disabled:opacity-30"
        title="Redo"
        disabled={isSourceMode}
      >
        ⟳
      </button>
      <div className="w-[1px] h-6 bg-gray-300 mx-1" />

      <button
        onClick={() => formatText('bold')}
        className={`px-3 py-1 hover:bg-gray-200 rounded font-bold transition-colors disabled:opacity-30`}
        title="Bold"
        disabled={isSourceMode}
      >
        B
      </button>
      <button
        onClick={() => formatText('italic')}
        className={`px-3 py-1 hover:bg-gray-200 rounded italic transition-colors disabled:opacity-30`}
        title="Italic"
        disabled={isSourceMode}
      >
        I
      </button>
      <button
        onClick={() => formatText('underline')}
        className={`px-3 py-1 hover:bg-gray-200 rounded underline transition-colors disabled:opacity-30`}
        title="Underline"
        disabled={isSourceMode}
      >
        U
      </button>

      <div className="w-[1px] h-6 bg-gray-300 mx-1" />

      <button
        onClick={formatParagraph}
        className="px-2 py-1 hover:bg-gray-200 rounded text-sm font-medium disabled:opacity-30"
        title="Normal Text"
        disabled={isSourceMode}
      >
        Normal
      </button>
      <button
        onClick={() => formatHeading('h1')}
        className="px-2 py-1 hover:bg-gray-200 rounded font-bold disabled:opacity-30 flex items-center"
        title="Heading 1"
        disabled={isSourceMode}
      >
        H1
      </button>
      <button
        onClick={() => formatHeading('h2')}
        className="px-2 py-1 hover:bg-gray-200 rounded font-semibold disabled:opacity-30 flex items-center"
        title="Heading 2"
        disabled={isSourceMode}
      >
        H2
      </button>
      <button
        onClick={formatQuote}
        className="px-2 py-1 hover:bg-gray-200 rounded italic disabled:opacity-30"
        title="Quote"
        disabled={isSourceMode}
      >
        Quote
      </button>

      <div className="w-[1px] h-6 bg-gray-300 mx-1" />

      <button
        onClick={insertLink}
        className={`px-2 py-1 rounded transition-colors disabled:opacity-30 ${isLink ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-200'}`}
        title="Insert Link"
        disabled={isSourceMode}
      >
        Link
      </button>

      <div className="w-[1px] h-6 bg-gray-300 mx-1" />

      <button
        onClick={() => editor.dispatchCommand(INSERT_UNORDERED_LIST_COMMAND, undefined)}
        className="px-2 py-1 hover:bg-gray-200 rounded transition-colors disabled:opacity-30"
        title="Bullet List"
        disabled={isSourceMode}
      >
        • List
      </button>
      <button
        onClick={() => editor.dispatchCommand(INSERT_ORDERED_LIST_COMMAND, undefined)}
        className="px-2 py-1 hover:bg-gray-200 rounded transition-colors disabled:opacity-30"
        title="Numbered List"
        disabled={isSourceMode}
      >
        1. List
      </button>

      <div className="w-[1px] h-6 bg-gray-300 mx-1" />

      <button
        onClick={insertTable}
        className="px-2 py-1 hover:bg-gray-200 rounded transition-colors flex items-center gap-1 disabled:opacity-30"
        title="Insert Table"
        disabled={isSourceMode}
      >
        Table
      </button>

      <div className="w-[1px] h-6 bg-gray-300 mx-1" />

      <button
        onClick={() => editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, 'left')}
        className="px-2 py-1 hover:bg-gray-200 rounded disabled:opacity-30"
        title="Left Align"
        disabled={isSourceMode}
      >
        Left
      </button>
      <button
        onClick={() => editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, 'center')}
        className="px-2 py-1 hover:bg-gray-200 rounded disabled:opacity-30"
        title="Center Align"
        disabled={isSourceMode}
      >
        Center
      </button>

      <div className="flex-grow" />

      <button
        onClick={onToggleSource}
        className={`px-3 py-1 rounded transition-colors flex items-center gap-2 ${isSourceMode ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-gray-200 hover:bg-gray-300'}`}
        title="Toggle Source Code"
      >
        <span>{isSourceMode ? 'View Visual' : 'View Source'}</span>
        <span className="text-xs font-mono">&lt;/&gt;</span>
      </button>
    </div>
  );
}
