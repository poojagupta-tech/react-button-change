import React, { useState } from 'react'

function Submit() {
    const[val,setVal] = useState({name : "harsh", isBanned :true});
  return (
    <div className='p-4'>
        <h1>Name : {val.name}</h1>
        <h2> isBanned : {val.isBanned.toString()}</h2>
      <button onClick = {()=> setVal({...val,isBanned: !val.isBanned})}className={`gap-10 flex px-3 py-1 ${val.isBanned ? "bg-red-400" : "bg-blue-400" } text-xs rounded-full text-white`}>Change</button>
    </div>
  )
}

export default Submit
