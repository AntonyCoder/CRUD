import './Item.css';
import CircleXmarkIcon from '@gravity-ui/icons/svgs/circle-xmark.svg';

function Item({ text, onDelete}) {
    const { content, id } = text;

    return (
        <div className="note-block" id={id}>
            <p className="note-text">
                {content}
            </p>
            <button className="delete-btn" onClick={onDelete}>
                <img src={CircleXmarkIcon} alt="delete" className="delete-icon" />
            </button>
        </div>
    )
}

export default Item;