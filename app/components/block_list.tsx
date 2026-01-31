import { useContext } from 'react';
import { Block } from '../components/block';
import { BlockListContext } from '../store/blocks';

export function BlockList() {
    const blockList = useContext(BlockListContext);
    return (
        <section className="h-full max-w-[800px] w-[75vh] border border-thin border-amber-100 rounded-md p-4">
            {
                blockList.map(
                    (blockItem, indx) => (
                        <Block {...blockItem} key={`Block-${indx}`}/>
                    )
                )
            }
        </section>
    );
}

