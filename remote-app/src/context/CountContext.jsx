import { createContext, useContext, useState } from 'react';

const CountContext = createContext();

export const CountProvider = ({ children }) => {
  const [count, setCount] = useState(0);

  const increaseCount = (e) => {
    setCount(prev=>prev+1);
  };

  const decreaseCount = (e) => {
    setCount(prev=>prev-1);
  };  

  const resetCount = (e) => {
    setCount(() => 0);
  };  

  return (
    <CountContext.Provider value={{count, increaseCount, decreaseCount, resetCount}}>
      {children}
    </CountContext.Provider>
  );
};

export const useSharedCount = () => {
  const context = useContext(CountContext);
  
  if (!context) throw new Error('useSharedCount must be used within a MyProvider');
  
  return context;
};
