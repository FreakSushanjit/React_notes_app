import React, { useState } from 'react'
import { X } from 'lucide-react'
const App = () => {

  const submitHandler = (e)=>{
    e.preventDefault()
    
    const copyTask = [...task]
    copyTask.push({title,details})
    setTask(copyTask)
    
    setTitle("")
    setDetails("")
  }


  const deleteNote = (idx) =>{
      const copyTask = [...task]
      copyTask.splice(idx,1)
      setTask(copyTask)
      
      
  }

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

  return (
    <div className='h-screen lg:flex bg-black text-white '>
      
      <form onSubmit={(e)=>{
            submitHandler(e)}
          }className='flex lg:w-1/2 items-start gap-4 p-10 flex-col '>          
        
        
        <h1 className='text-4xl font-bold'>Add Notes</h1>


        <input 
          type="text" 
          value={title}
          onChange={(e)=>{
            setTitle(e.target.value)
          }}
          placeholder='Enter notes headings'
          className='px-5 py-2 font-medium border-2 w-full outline-none rounded' 
        />
        
        
        <textarea  
          placeholder="Enter Write details" 
          value={details}
          onChange={(e)=>{
            setDetails(e.target.value)
          }}
          className='px-5 h-40 py-2 font-medium flex items-start flex-row border-2 w-full outline-none rounded'
        />
        
        
        <button className='bg-white active:scale-95 text-black w-full px-5 py-2 rounded'>Add notes</button>
        
      </form>
      
      <div className=' lg:border-l-2 lg:w-1/2 p-10'>
      
        <h1 className='text-4xl font-bold'>Recent notes</h1>
      
        <div className='flex flex-wrap gap-5 mt-5 h-[90%] overflow-auto'>  
          {task.map(function(elem,idx){
            return <div key={idx} className="flex justify-between flex-col item start relative h-52 w-40 bg-cover rounded-xl text-black py-8 pb-5 px-4 bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7IEWt_VpnpuNpzA-QMXRZCxbBmF71r9Rm3tXLRx9Q-A&s=10')]">
              <div>
                <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
                <p className='mt-2 line-clamp-4 leading-tight font-medium text-gray-500'>{elem.details}</p>
              </div>
              <button 
              onClick={()=>{
                deleteNote(idx)
              }}
              className='bg-red-500 active:scale-95  py-1 text-xs rounded font-bold text-white w-full'>delete</button>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App