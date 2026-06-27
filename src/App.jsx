import { useEffect, useState } from 'react'
import Navbar from './Navbar'
import { v4 as uuidv4 } from 'uuid';
import { FaEdit } from "react-icons/fa"; import { MdDelete } from "react-icons/md";


function App() {
  const handleEdit = (e, id) => {
    let t = todos.filter(item => item.id === id)
    setTodo(t[0].todo)

    let newTodos = todos.filter(item => {
      return item.id !== id
    });

    setTodos(newTodos)
    saveTOLS()

  }
  const handleDelete = (e, id) => {

    let newTodos = todos.filter(item => {
      return item.id !== id
    });

    setTodos(newTodos)
    saveTOLS()

  }
  const handleChange = (e) => {
    setTodo(e.target.value)

  }
  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
    saveTOLS()
  }
  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id === id;
    })
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    setTodos(newTodos)
    saveTOLS()

  }
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)
  useEffect(() => {
    let todostring = localStorage.getItem("todos")
    if (todostring) {
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }

  }, [])
  const saveTOLS = () => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }
  const togglefinished = (e) => {
    setshowFinished(!showFinished)
  }

  return (
    <>
      <Navbar />
      <div className="mx-3 md:mx-auto md:w-1/2 my-5 rounded-xl bg-violet-100 p-4 min-h-[80vh]">
        <h1 className='text-center font-bold text-2xl'>iTask-Manage your Todos at one place</h1>
        <div className="addtodo my-5 flex flex-col gap-4">
          <h2 className='text-lg font-bold '>Add a todo</h2>
          <div className="flex"><input onChange={handleChange} value={todo} type="text" className='w-full rounded-full py-1 px-5 ' />
          <button onClick={handleAdd} disabled={todo.length <= 3} className=' disabled:bg-violet-500 bg-violet-800 hover:bg-violet-950 mx-2  p-2 py-1 text-sm font-bold text-white rounded-full '>Add</button></div>
          
        </div>
        <div className='flex items-center gap-2'><input onChange={togglefinished} type="checkbox" checked={showFinished} id="" /><span >show finished</span></div>
        <div className='h-[1px] bg-black opacity-15 w-[90%] mx-auto my-2'></div>
        

        <h2 className='font-bold text-lg'>Your Todos</h2>
        <div className="todos">
          {todos.length === 0 && <div className='m-5'>No Todos to display</div>}
          {todos.map(items => {


            return (showFinished || !items.isCompleted) && <div key={items.id} className="todo flex justify-between w-full  my-3">
              <div className='flex gap-5'>    <input name={items.id} onChange={handleCheckbox} type="checkbox" checked={items.isCompleted} id="" />
                <div className={items.isCompleted ? "line-through" : ""}>{items.todo}</div></div>

              <div className="buttons flex h-full">
                <button onClick={(e) => handleEdit(e, items.id)} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1'><FaEdit />
                </button>
                <button onClick={(e) => handleDelete(e, items.id)} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1'><MdDelete />
                </button>
              </div>
            </div>
          })}
        </div>
      </div>

    </>
  )
}

export default App
