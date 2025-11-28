import { useState, useEffect } from "react";

const LifecycleLogger = () => {
  //ComponentDidUpdate
  useEffect(() => {
    console.log("composant mounted");

    //ComponentWillUnmount
    return () => {
      console.log("component unmounted....");
    };
  }, []);

  const [count, setCount] = useState(0);

  //ComponentDidUpdate
  useEffect(() => {
    if (count > 0) {
      console.log("component updated", count);
    }
  }, [count]);

  const increment = () => {
    setCount((prevCount) => prevCount + 1);
  };

  return (
    <div className="logger-container ">
      <h2>LifecycleLogger</h2>
      <p>Count : {count}</p>
      <button onClick={increment}>Update</button>
    </div>
  );
};

export default LifecycleLogger;
