import './Form.css';
import ArrowChevronRightIcon from '@gravity-ui/icons/svgs/arrow-chevron-right.svg';

function Form({ onSubmit }) {

    return (
        <form className="form" onSubmit={onSubmit}>
            <label className="label" htmlFor='input'>
                New Note
            </label>
            <textarea name="content" id='input' className='input' required/>
            <button className="send-btn">
                <img src={ArrowChevronRightIcon} alt="send" className="send-icon" />
            </button>
        </form>
    )
}

export default Form;