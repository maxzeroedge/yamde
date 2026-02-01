import { useContext } from 'react';
import { type BlockItem } from '../types/block';
import { BlockListDispatchContext } from '../store/blocks';

import Markdown from 'react-markdown';
import rehypeMermaid from 'rehype-mermaid';
import remarkReferPlantUml from 'remark-refer-plantuml';

export const Block = (props: BlockItem) => {
    return (
        <div className="h-full w-full hover:border hover:border-thin hover:border-blue-50 rounded-md" contentEditable={true}>
            <Markdown remarkPlugins={[remarkReferPlantUml]} rehypePlugins={[rehypeMermaid]}>
                {props.content}
            </Markdown>
        </div>
    );
}
