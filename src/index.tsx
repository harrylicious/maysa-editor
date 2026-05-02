import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';
import { LexicalErrorBoundary } from '@lexical/react/LexicalErrorBoundary';
import { TableNode, TableCellNode, TableRowNode } from '@lexical/table';
import { ListItemNode, ListNode } from '@lexical/list';
import { CodeNode, CodeHighlightNode } from '@lexical/code';
import { LinkNode, AutoLinkNode } from '@lexical/link';
import { HeadingNode, QuoteNode } from '@lexical/rich-text';
import { TablePlugin } from '@lexical/react/LexicalTablePlugin';
import { TableActionMenuPlugin } from './plugins/TableActionMenuPlugin';
import { TableCellResizerPlugin } from './plugins/TableCellResizerPlugin';
import { ListPlugin } from '@lexical/react/LexicalListPlugin';
import { CheckListPlugin } from '@lexical/react/LexicalCheckListPlugin';
import { LinkPlugin } from '@lexical/react/LexicalLinkPlugin';
import { AutoLinkPlugin } from '@lexical/react/LexicalAutoLinkPlugin';
import { ToolbarPlugin } from './plugins/ToolbarPlugin';
import { $generateHtmlFromNodes, $generateNodesFromDOM } from '@lexical/html';
import { $getRoot, $insertNodes } from 'lexical';
import { useState, useCallback, useEffect } from 'react';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import './styles/editor.css';

const URL_MATCHER =
  /((https?:\/\/(www\.)?)|(www\.))[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&//=]*)/;

const MATCHERS = [
  (text: string) => {
    const match = URL_MATCHER.exec(text);
    if (match === null) {
      return null;
    }
    const fullMatch = match[0];
    return {
      index: match.index,
      length: fullMatch.length,
      text: fullMatch,
      url: fullMatch.startsWith('http') ? fullMatch : `https://${fullMatch}`,
    };
  },
];

const theme = {
  ltr: 'ltr',
  rtl: 'rtl',
  placeholder: 'editor-placeholder text-gray-400 absolute top-4 left-4 pointer-events-none',
  paragraph: 'editor-paragraph mb-2',
  quote: 'editor-quote border-l-4 border-gray-300 pl-4 italic',
  heading: {
    h1: 'text-3xl font-bold mb-4',
    h2: 'text-2xl font-bold mb-3',
    h3: 'text-xl font-bold mb-2',
    h4: 'text-lg font-bold mb-1',
    h5: 'text-md font-bold',
  },
  list: {
    nested: {
      listitem: 'list-none',
    },
    ol: 'list-decimal ml-6',
    ul: 'list-disc ml-6',
    listitem: 'mb-1',
  },
  image: 'editor-image',
  link: 'text-blue-600 underline cursor-pointer hover:no-underline',
  text: {
    bold: 'font-bold',
    italic: 'italic',
    overflowed: 'editor-text-overflowed',
    hashtag: 'editor-text-hashtag',
    underline: 'underline',
    strikethrough: 'line-through',
    underlineStrikethrough: 'underline line-through',
    code: 'bg-gray-100 rounded px-1 py-0.5 font-mono text-sm',
  },
  code: 'bg-gray-800 text-white p-4 rounded-lg font-mono text-sm overflow-x-auto my-4 block',
  codeHighlight: {
    atrule: 'text-purple-400',
    attr: 'text-yellow-300',
    boolean: 'text-red-400',
    builtin: 'text-green-400',
    cdata: 'text-gray-400',
    char: 'text-green-400',
    class: 'text-yellow-300',
    'class-name': 'text-yellow-300',
    comment: 'text-gray-500 italic',
    constant: 'text-red-400',
    deleted: 'text-red-400',
    doctype: 'text-gray-400',
    entity: 'text-yellow-300',
    function: 'text-blue-400',
    important: 'text-purple-400',
    inserted: 'text-green-400',
    keyword: 'text-purple-400',
    namespace: 'text-purple-400',
    number: 'text-orange-400',
    operator: 'text-gray-300',
    prolog: 'text-gray-400',
    property: 'text-yellow-300',
    punctuation: 'text-gray-400',
    regex: 'text-orange-400',
    selector: 'text-green-400',
    string: 'text-green-300',
    symbol: 'text-red-400',
    tag: 'text-red-400',
    url: 'text-blue-400',
    variable: 'text-orange-300',
  },
  table: 'border-collapse border border-gray-300 w-full my-4',
  tableCell: 'border border-gray-300 p-2 min-w-[100px] relative',
  tableCellHeader: 'bg-gray-100 font-bold',
  tableSelection: 'editor-tableSelection bg-blue-100/30',
};

function onError(error: Error) {
  console.error(error);
}

/**
 * Component to handle HTML Source Code View
 */
function SourceViewPlugin({
  isSourceMode,
  html,
  setHtml
}: {
  isSourceMode: boolean;
  html: string;
  setHtml: (html: string) => void;
}) {
  const [editor] = useLexicalComposerContext();

  // Sync Lexical -> HTML when switching TO source mode
  useEffect(() => {
    if (isSourceMode) {
      editor.update(() => {
        const currentHtml = $generateHtmlFromNodes(editor);
        setHtml(currentHtml);
      });
    }
  }, [isSourceMode, editor, setHtml]);

  // Sync HTML -> Lexical when switching FROM source mode
  useEffect(() => {
    if (!isSourceMode && html) {
      editor.update(() => {
        const parser = new DOMParser();
        const dom = parser.parseFromString(html, 'text/html');
        const nodes = $generateNodesFromDOM(editor, dom);

        const root = $getRoot();
        root.clear();
        root.append(...nodes);
      });
    }
  }, [isSourceMode, editor]);

  if (!isSourceMode) return null;

  return (
    <textarea
      className="w-full min-h-[300px] p-4 font-mono text-sm bg-gray-900 text-green-400 outline-none resize-none"
      value={html}
      onChange={(e) => setHtml(e.target.value)}
      spellCheck={false}
    />
  );
}

export function MaysaEditor() {
  const [isSourceMode, setIsSourceMode] = useState(false);
  const [html, setHtml] = useState('');

  const initialConfig = {
    namespace: 'MaysaEditor',
    theme,
    onError,
    nodes: [
      HeadingNode,
      ListNode,
      ListItemNode,
      QuoteNode,
      CodeNode,
      CodeHighlightNode,
      TableNode,
      TableCellNode,
      TableRowNode,
      LinkNode,
      AutoLinkNode,
    ],
  };

  const placeholder = <div className={theme.placeholder}>Start typing...</div>;

  return (
    <div className="relative rounded-lg border border-gray-300 bg-white shadow-sm font-sans text-gray-900 overflow-hidden">
      <LexicalComposer initialConfig={initialConfig}>
        <div className="editor-shell flex flex-col">
          <ToolbarPlugin
            isSourceMode={isSourceMode}
            onToggleSource={() => setIsSourceMode(!isSourceMode)}
          />
          <div className="editor-container relative overflow-y-auto">
            {!isSourceMode && (
              <div className="p-4 min-h-[300px]">
                <RichTextPlugin
                  contentEditable={
                    <ContentEditable
                      className="editor-input outline-none min-h-[260px]"
                      aria-placeholder="Start typing..."
                      placeholder={placeholder}
                    />
                  }
                  placeholder={placeholder}
                  ErrorBoundary={LexicalErrorBoundary}
                />
              </div>
            )}

            <SourceViewPlugin
              isSourceMode={isSourceMode}
              html={html}
              setHtml={setHtml}
            />

            <HistoryPlugin />
            <ListPlugin />
            <TablePlugin />
            <TableActionMenuPlugin />
            {!isSourceMode && <TableCellResizerPlugin />}
            <CheckListPlugin />
            <LinkPlugin />
            <AutoLinkPlugin matchers={MATCHERS} />
          </div>
        </div>
      </LexicalComposer>
    </div>
  );
}
