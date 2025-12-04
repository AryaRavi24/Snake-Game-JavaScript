import Rectangle from './Rectangle'
import SnakeGame from './SnakeGame'
import viteLogo from '/vite.svg'

function App() {

  return (
    <>
    
      {/* <main className=' h-screen  w-screen bg-lime-100 flex justify-center items-start pt-50'> */}
        {/* <div className="w-xl">
          <h1 className='text-center p-3 cherry-bomb-one-regular text-amber-800 text-8xl animate-pulse-scale'>Snake Game</h1>
          <div className="border w-70 mt-20 text-center text-5xl px-2 py-4 cherry-bomb-one-regular mx-auto bg-green-600 text-lime-100 rounded-full">Play Game</div>

        </div> */}
        {/* <Rectangle /> */}
          <SnakeGame />
        
      {/* </main> */}
        
    </>
  )
}

export default App
