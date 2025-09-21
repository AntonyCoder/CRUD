import './List.css';
import ArrowsRotateRightIcon from '@gravity-ui/icons/svgs/arrows-rotate-right.svg';
import Item from '../Item/Item';

function List({ notes , onDelete, onUpdate}) {

    return (
        <div className="notes-list">
            <div className="list-header">
                <p className="title">Notes</p>
                <button className="update-btn" onClick={onUpdate}>
                    <img src={ArrowsRotateRightIcon} alt="update" className="update-icon" />
                </button>
            </div>
            <div className="list">
                {notes.map((item, itemId) => (
                    <Item text={item} key={itemId} onDelete={onDelete}/>
                ))}
            </div>
        </div>
    )
}

export default List;