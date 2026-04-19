import { useSharedCount } from '../context/CountContext.jsx';
import '../index.css';

const Counter = () => {

  const { count, increaseCount, decreaseCount, resetCount } = useSharedCount()

  return(
    <>
      <div className='count-container'>
        <h3>Shared Count in Remote (mfe2): {count}</h3>
        <button className='mfe2-btn' onClick={increaseCount}>Increase Count</button>
        <button className='mfe2-btn' onClick={decreaseCount}>Decrease Count</button>
        <button className='mfe2-btn' onClick={resetCount}>Reset Count</button>
      </div>
    </>
  );
};

export default Counter;