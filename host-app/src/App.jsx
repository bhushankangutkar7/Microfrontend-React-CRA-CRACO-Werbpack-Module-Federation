import './App.css'
import RemoteApp from 'remoteApp/RemoteApp';
import { useSharedCount } from 'remoteApp/CountContext';

function App() {

  const { count, increaseCount, decreaseCount, resetCount} = useSharedCount();

  return (
    <>
      <div className="app">
        <div className="host-container">
          <h1>Host Container (mfe1)</h1>
          <h3>Shared Count in Host (mfe1) : {count}</h3>

          <button className='mfe1-btn' onClick={increaseCount}>Increment</button>
          <button className='mfe1-btn' onClick={decreaseCount}>Decrement</button>
          <button className='mfe1-btn' onClick={resetCount}>Reset</button>

          <div className="remote-container">
          <h2>Remote Component</h2>
            <RemoteApp />
          </div>
        </div>
      </div>
    </>
  )
}

export default App
