import { useState } from 'react'; 


export default function TodoList() {
  const [ toDo, setToDo ] = useState('');
  const [ toDoList, setToDoList ] = useState([]);

  const handleAdd = () => {
    if (toDo !== '') {
      setToDoList(previous => [...previous,toDo]) 
      setToDo("");
      console.log(toDoList);
    }
  }

  const deleteTask = (item) => {
    const update = toDoList.filter( (task) => task !== item); 
    setToDoList(update)
  }  

  return (
    <div className="container">
      <h1 className="heading">TO DO LIST</h1>
      <input type="text" value={toDo} onChange={(e) => {
        setToDo(e.target.value)
      }} 
      placeholder='Add task here' className="input-task" /> 
      <button onClick={handleAdd} className="add-button">&#43;</button>
      <ul className="list-container">
        { toDoList.map((item, index) => {
          return <li key={index}
          className="items-container">
            <p className="items">{item}</p>
            <button onClick={() => deleteTask(item)}
              className='delete-button'>&times;</button>
          </li>
          
        })}
      </ul>
    </div>
  )
}