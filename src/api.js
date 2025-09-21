async function fetchData(setNotes) {
    const response = await fetch('http://localhost:7000/notes');
    const data = await response.json();

    setNotes(data);
}

async function sendData(note) {
    const options = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json;charset=utf-8'
        },
        body: JSON.stringify(note)
    }

    const response = await fetch('http://localhost:7000/notes', options)

}

async function deleteNote(id){
    const options = {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json;charset=utf-8'
        },
    }
    const response = await fetch(`http://localhost:7000/notes/${id}`, options)
}

export {fetchData, sendData, deleteNote}