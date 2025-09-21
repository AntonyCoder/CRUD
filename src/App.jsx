import './App.css';
import { useState } from 'react';
import Form from './components/Form/Form';
import List from './components/List/List';
import { useEffect } from 'react';
import { fetchData, sendData, deleteNote } from './api';

function App() {
  const [notes, setNotes] = useState([]);

  //Обработка отправки заметки
  function handleSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    sendData(data).then(refreshNotes);
    
    form.reset();
  }

  //Обработка удаления заметки
  function handleDelete(e){
    const noteId = e.target.closest('.note-block').id

    deleteNote(noteId).then(refreshNotes)
  }

  //Обработка обновления заметок
  function handleUpdate(){
    refreshNotes();
  }

  //Обновление заметок
  function refreshNotes(){
    fetchData(setNotes);
  }

  useEffect(() => {
    refreshNotes();
  }, [])


  return (
    <div className="app">
      <List notes={notes} onDelete={handleDelete} onUpdate={handleUpdate}/>
      <Form onSubmit={handleSubmit} />
    </div>
  )
}

export default App;
