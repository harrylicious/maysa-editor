import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import {
    $getTableAndElementByKey,
    $isTableCellNode,
    $isTableNode,
    getTableElement,
    $findCellNode,
    $insertTableColumnAtSelection,
    $insertTableRowAtSelection,
    $deleteTableColumnAtSelection,
    $deleteTableRowAtSelection,
} from '@lexical/table';
import {
    $getSelection,
    $isRangeSelection,
    $setSelection,
} from 'lexical';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export function TableActionMenuPlugin() {
    const [editor] = useLexicalComposerContext();
    const [menuConfig, setMenuConfig] = useState<{
        x: number;
        y: number;
    } | null>(null);
    const menuRef = useRef<HTMLDivElement>(null);

    const onContextMenu = useCallback((event: MouseEvent) => {
        event.preventDefault();
        const target = event.target as HTMLElement;
        const tableCell = target.closest('td, th');

        if (tableCell) {
            setMenuConfig({
                x: event.clientX,
                y: event.clientY,
            });
        } else {
            setMenuConfig(null);
        }
    }, []);

    useEffect(() => {
        const editorElement = editor.getRootElement();
        if (editorElement) {
            editorElement.addEventListener('contextmenu', onContextMenu);
            return () => editorElement.removeEventListener('contextmenu', onContextMenu);
        }
    }, [editor, onContextMenu]);

    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setMenuConfig(null);
            }
        };
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    const insertRowAbove = () => {
        editor.update(() => {
            $insertTableRowAtSelection(false);
        });
        setMenuConfig(null);
    };

    const insertRowBelow = () => {
        editor.update(() => {
            $insertTableRowAtSelection(true);
        });
        setMenuConfig(null);
    };

    const insertColumnLeft = () => {
        editor.update(() => {
            $insertTableColumnAtSelection(false);
        });
        setMenuConfig(null);
    };

    const insertColumnRight = () => {
        editor.update(() => {
            $insertTableColumnAtSelection(true);
        });
        setMenuConfig(null);
    };

    const deleteRow = () => {
        editor.update(() => {
            $deleteTableRowAtSelection();
        });
        setMenuConfig(null);
    };

    const deleteColumn = () => {
        editor.update(() => {
            $deleteTableColumnAtSelection();
        });
        setMenuConfig(null);
    };

    if (!menuConfig) return null;

    return createPortal(
        <div
            ref={menuRef}
            className="table-action-menu fixed bg-white shadow-xl border border-gray-200 rounded-lg p-1 min-w-[160px] z-[10000] animate-in fade-in zoom-in duration-200"
            style={{
                left: menuConfig.x,
                top: menuConfig.y,
            }}
        >
            <button onClick={insertRowAbove} className="table-action-menu-item">
                <span>⬆️</span> Insert Row Above
            </button>
            <button onClick={insertRowBelow} className="table-action-menu-item">
                <span>⬇️</span> Insert Row Below
            </button>
            <div className="table-action-menu-divider" />
            <button onClick={insertColumnLeft} className="table-action-menu-item">
                <span>⬅️</span> Insert Column Left
            </button>
            <button onClick={insertColumnRight} className="table-action-menu-item">
                <span>➡️</span> Insert Column Right
            </button>
            <div className="table-action-menu-divider" />
            <button onClick={deleteRow} className="table-action-menu-item danger">
                <span>🗑️</span> Delete Row
            </button>
            <button onClick={deleteColumn} className="table-action-menu-item danger">
                <span>🗑️</span> Delete Column
            </button>
        </div>,
        document.body
    );
}
