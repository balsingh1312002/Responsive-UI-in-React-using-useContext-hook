import { useContext } from "react"
import CountContext from './../../../context/CountContext';

const button = ({name}) => {
 const data = useContext(CountContext);
 console.log(data);
  return (
    <div>
        <button onClick={()=>{data.setCount(data.count + 1)}} className='btn'>{name}</button>
    </div>
  )
};

export default button