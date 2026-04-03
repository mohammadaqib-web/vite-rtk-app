import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, reset } from "../redux/counterSlice";

const Counter = () => {
  const counterValue = useSelector((state) => state.counter);
  const dispatch = useDispatch();

  return (
    <div>
      {counterValue.value}
      <br />
      <button onClick={() => dispatch(increment({number:1,name:"aqib"}))}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  );
};

export default Counter;
