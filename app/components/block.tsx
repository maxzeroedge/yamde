import { useContext } from 'react';
import { type BlockItem } from '../types/block';
import { BlockListDispatchContext } from '../store/blocks';

export const Block = (props: BlockItem) => {
    return (
        <div className="h-full w-full hover:border hover:border-thin hover:border-blue-50 rounded-md" contentEditable={true}>
            {props.content}
        </div>
    );
}
