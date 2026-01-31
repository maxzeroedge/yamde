import { useReducer } from 'react';
import { BlockList } from '../components/block_list';
import {
    initialBlockList,
    BlockListContext,
    BlockListDispatchContext,
    BlockListReducer
} from '../store/blocks';

export function Editor() {
    const [blockList, dispatch] = useReducer(
        BlockListReducer,
        initialBlockList
    );
    return (
        <main className="flex items-center justify-center p-8 w-screen h-screen"> 
            <BlockListContext value={blockList}>
                <BlockListDispatchContext value={dispatch}>
                    <BlockList />
                </BlockListDispatchContext>
            </BlockListContext>
        </main>
    );
}

