import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import {
    $getTableAndElementByKey,
    $isTableCellNode,
    $isTableNode,
    getDOMCellFromTarget,
    TableCellNode,
    TableNode,
} from '@lexical/table';
import { calculateZoomLevel } from '@lexical/utils';
import {
    $getNearestNodeFromDOMNode,
    $getNodeByKey,
    NodeKey,
} from 'lexical';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export function TableCellResizerPlugin() {
    const [editor] = useLexicalComposerContext();
    const [resizerConfig, setResizerConfig] = useState<{
        x: number;
        y: number;
        height: number;
        nodeKey: string;
    } | null>(null);
    const resizerRef = useRef<HTMLDivElement>(null);
    const isResizing = useRef(false);
    const mouseStartPos = useRef(0);
    const startWidth = useRef(0);

    const onMouseMove = useCallback((event: MouseEvent) => {
        const target = event.target as HTMLElement;
        const cell = target.closest('td, th');

        if (cell && !isResizing.current) {
            const rect = cell.getBoundingClientRect();
            let nodeKey: string | null = null;
            editor.getEditorState().read(() => {
                const lexicalNode = $getNearestNodeFromDOMNode(cell);
                if ($isTableCellNode(lexicalNode)) {
                    nodeKey = lexicalNode.getKey();
                }
            });

            if (nodeKey && event.clientX > rect.right - 10) {
                setResizerConfig({
                    x: rect.right - 2,
                    y: rect.top,
                    height: rect.height,
                    nodeKey,
                });
            } else if (!isResizing.current) {
                setResizerConfig(null);
            }
        } else if (!isResizing.current) {
            setResizerConfig(null);
        }
    }, [editor]);

    const onMouseDown = (event: React.MouseEvent) => {
        if (!resizerConfig) return;

        isResizing.current = true;
        mouseStartPos.current = event.clientX;
        const domElement = editor.getElementByKey(resizerConfig.nodeKey);
        if (domElement) {
            startWidth.current = domElement.getBoundingClientRect().width;
        }

        const onMouseUp = () => {
            isResizing.current = false;
            document.removeEventListener('mousemove', onDragging);
            document.removeEventListener('mouseup', onMouseUp);
        };

        const onDragging = (dragEvent: MouseEvent) => {
            if (!isResizing.current) return;

            const diff = dragEvent.clientX - mouseStartPos.current;
            const newWidth = Math.max(50, startWidth.current + diff);

            editor.update(() => {
                const node = $getNodeByKey(resizerConfig.nodeKey);
                if ($isTableCellNode(node)) {
                    const tableNode = node.getParent();
                    if ($isTableNode(tableNode)) {
                        // Simplified resizing logic for local version
                        (node as any).__width = newWidth;
                        const htmlElement = editor.getElementByKey(node.getKey()) as HTMLElement;
                        if (htmlElement) htmlElement.style.width = `${newWidth}px`;
                    }
                }
            });
        };

        document.addEventListener('mousemove', onDragging);
        document.addEventListener('mouseup', onMouseUp);
    };

    useEffect(() => {
        const editorElement = editor.getRootElement();
        if (editorElement) {
            editorElement.addEventListener('mousemove', onMouseMove);
            return () => editorElement.removeEventListener('mousemove', onMouseMove);
        }
    }, [editor, onMouseMove]);

    if (!resizerConfig) return null;

    return createPortal(
        <div
            ref={resizerRef}
            onMouseDown={onMouseDown}
            className={`table-cell-resizer fixed bg-blue-500/20 hover:bg-blue-500 z-[1000] cursor-col-resize transition-opacity ${resizerConfig ? 'opacity-100' : 'opacity-0'}`}
            style={{
                left: resizerConfig.x,
                top: resizerConfig.y,
                height: resizerConfig.height,
                width: '4px',
            }}
        />,
        document.body
    );
}
