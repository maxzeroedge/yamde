

export const AddBlock = () => {  
    const dispatch = useContext(BlockListDispatchContext);
    const addBlock = () => {
        dispatch({
            type: 'add-block',
            payload: {
                ...props
            }
        });
    }
    return <button className="p-8 text-xl w-full" onClick={addBlock}>+</button>;
}
