
import React, { useState } from 'react'
import Cart from './components/Cart';

const App = () => {

  const [name, setName] = useState('');
  const [number, setNumber] = useState('');
  const [data, setData] = useState([]);

  const submitHandler = (e)=>{
    e.preventDefault();


    if(!name || !number)  return alert("Both field required");


    setData([...data,{name,number}]);
  
    console.log(data);
    setName('');
    setNumber('');
  }


  const  deleteHandler = (idx)=>{
    
    const copyUser = [...data];

    copyUser.splice(idx,1);

    setData(copyUser);
  }

  return (
    <div className="w-full min-h-screen bg-zinc-900 text-white p-10  ">

      <div className="main w-full bg-zinc-900 text-white mb-10" >
        <form onSubmit={(e)=>{
          submitHandler(e);
        }} className='w-[35%] bg-zinc-800 rounded-md p-10'>
            <input value={name} onChange={(e)=>{
              setName(e.target.value)
            }} className='px-3 py-2 outline-none block bg-transparent border-2  border-zinc-700 w-full rounded-md mb-3' type="text" name='name' placeholder='name' />
            <input value={number} onChange={(e)=>{
              setNumber(e.target.value)
            }} className='px-3  py-2 outline-none block bg-transparent border-2  border-zinc-700 w-full rounded-md mb-3' type="number" name='number' placeholder='number' />
            <input className='px-4 py-2 bg-blue-500 rounded-md' type="submit" name='submit' value="save" />
        </form>
      </div>

            <div className='flex gap-5 flex-wrap '>
              
{data.map((item,idx)=>{
  return <Cart key={idx} name={item.name} number={item.number} deleteHandler={deleteHandler} />
})}

 </div>

    </div>
  )
}

export default App
