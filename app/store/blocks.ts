import { createContext } from 'react';
import { type BlockItem } from '../types/block';

export const createBlankBlockOfType = (type?: string): BlockItem => {
    return {
        id: 'temp_block',
        content: 'Base Block'
    };
}

export const initialBlockList: BlockItem[] = [createBlankBlockOfType()];

export const BlockListReducer = (blockItems: BlockItem[], action): BlockItem => {
    switch (action.type) {
        case 'add-block':
            const blockIndex = blockItems.findIndex((blockItem: BlockItem) => {
                return blockItem.id === action.payload.id;
            });
            return blockItems.toSpliced(
                blockIndex > -1 ? blockIndex : blockItems.length,
                0,
                createBlankBlockOfType(action.payload.type)
            );
        case 'edit-block':
            return blockItems.map((blockItem: BlockItem) => {
                if (blockItem.id === action.payload.id) {
                    return {
                        ...blockItem,
                        content: action.payload.content
                    }
                }
                return blockItem;
            });
        default:
            return blockItems;
    }
}

export const BlockListContext = createContext<BlockItem>(null);
export const BlockListDispatchContext = createContext(null);
