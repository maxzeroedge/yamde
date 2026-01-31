import { useContext } from 'react';
import { type BlockItem } from '../types/block';
import { BlockListDispatchContext } from '../store/blocks';

export const Block = (props: BlockItem) => {
    const dispatch = useContext(BlockListDispatchContext);
    const addBlock = () => {
        dispatch({
            type: 'add-block',
            payload: {
                ...props
            }
        });
    }
    return (
        <>
            <div className="h-full w-full border border-thin border-blue-50 rounded-md" contentEditable={true}>
                {props.content}
            </div>
            <button className="p-8 text-xl w-full" onClick={addBlock}>+</button>
        </>
    );
}
