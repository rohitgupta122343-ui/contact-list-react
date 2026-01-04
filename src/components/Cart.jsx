import React from 'react'

const Cart = (props) => {

    
  return (
    <div className="w-64 ">
      <div className="cart p-5 bg-zinc-800 rounded-md flex items-center gap-4">
        
        <img
          className="w-12 h-12 rounded-full object-cover border"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQdVgSoJ_6jouY4v5cmPt2mlTY7nS7gjMzng&s"
          alt=""
        />

        <div>
          <h2>{props.name}</h2>
          <p>{props.number}</p>
        </div>

        <div className='ml-12 text-red-500  text-sm'>
          <button onClick={()=>{
            props.deleteHandler(props.idx)
          }}>Delete</button>
        </div>

      </div>
    </div>
  )
}

export default Cart
