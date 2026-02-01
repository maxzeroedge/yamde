import { useContext } from 'react';
import { AddBlock } from '../components/add_block';
import { Block } from '../components/block';
import { BlockListContext } from '../store/blocks';

export function BlockList() {
    const blockList = useContext(BlockListContext);
    return (
        <section className="h-full max-w-[800px] w-[75vh] hover:border hover:border-thin hover:border-amber-100 rounded-md p-4">
            {
                blockList.map(
                    (blockItem, indx) => (
                        < key={`Block-${indx}`}>
                            <Block {...blockItem} key={`Block-${indx}`}/>
                            <AddBlock />
                        </>
                    )
                )
            }
        </section>
    );
}

