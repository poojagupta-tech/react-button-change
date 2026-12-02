import React from 'react'

function ButtonChange() {
  return (
    <div className='h-screen w-full bg-zinc-300 flex items-center justify-center gap-8'>

      <div className='w-80 bg-zinc-200 rounded-xl overflow-hidden shadow-lg'>
        
        <img
          className="w-full h-64 object-cover"
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600"
          alt="Beautiful portrait"
        />

        <div className='p-4'>
          <h2 className='font-bold text-xl'>Beautiful Lady</h2>
          <h3 className='font-semibold text-lg text-zinc-600'>Nice Picture</h3>
        </div>

      </div>

      <button className='rounded-full text-white text-xl bg-blue-600 px-6 py-2 hover:bg-blue-700'>
        Change
      </button>

    </div>
  )
}

export default ButtonChange