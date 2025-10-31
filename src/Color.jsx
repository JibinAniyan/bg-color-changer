import React, { useState } from 'react'

function Color() {

  const [color, setColor] = useState('red') // default color is red

  return (
    <div style={{ height: '100vh', backgroundColor: color }} className='d-flex flex-column justify-content-center align-items-center'>
      <h2 className='mb-4' style={{fontFamily:"Archivo Black",color:'white',textShadow:'20px 20px 20px black'}}>BACKGROUND COLOR CHANGER</h2>
      <div>
        <button onClick={() => setColor('red')} className='btn btn-danger mx-2'>Red</button>
        <button onClick={() => setColor('green')} className='btn btn-success mx-2'>Green</button>
        <button onClick={() => setColor('blue')} className='btn btn-primary mx-2'>Blue</button>
      </div>
    </div>
  )
}

export default Color