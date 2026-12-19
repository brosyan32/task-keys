import { useState } from 'react';
import { IItem } from './index';

function Item(props: { item: IItem }) {
    const [name, setName] = useState(props.item.name);
    const [value, setValue] = useState(name);
    const [editing, setEditing] = useState(false);

    if (editing) {
        return (
            <input
                value={value}
                autoFocus
                onChange={(event) => {
                    setValue(event.target.value);
                }}
                onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                        setName(value);
                        setEditing(false);
                    }

                    if (event.key === 'Escape') {
                        setValue(name);
                        setEditing(false);
                    }
                }}
            />
        );
    }

    return <div onClick={() => setEditing(true)}>{name}</div>;
}

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const items = [...props.initialData].sort((a, b) => {
        if (props.sorting === 'ASC') {
            return a.id - b.id;
        }

        return b.id - a.id;
    });

    return (
        <div>
            {items.map((item) => (
                <Item key={item.id} item={item} />
            ))}
        </div>
    );
}
