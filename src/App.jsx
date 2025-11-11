import { useState } from 'react'

const History = ({allCLicks}) =>{
  if(allCLicks.length === 0){
    return(
      <div>
        Presiona los botones por favor
      </div>
    )
  }

  return(
    <div>
      Historial de clicks: {allCLicks.join(' ')}
    </div>
  )
}

const Button = ({handleClick, text}) => <button onClick={handleClick}>{text}</button>

const App = () =>{
  const [left, setLeft] = useState(0);
  const [right, setRight] = useState(0);
  const [allClicks, setAll] = useState([]);
  const [total, setTotal] = useState(0);

  const handleLeftCLick = () =>{
    const left2 = left + 1;
    setLeft(left2);
    setAll(allClicks.concat('L'));
    setTotal(left2 + right);
  }

  const handleRightCLick = () =>{
    const right2 = right + 1;
    setRight(right2);
    setAll(allClicks.concat('R'));
    setTotal(left + right2);
  }

  
  return(
    <div>
      Click Left: {left}
      <Button handleClick = {handleLeftCLick} text="Left"/>
      <Button handleClick = {handleRightCLick} text="Right"/>
      Click Right: {right}

      <History allCLicks = {allClicks}/>
      <p>Total: {total}</p>
    </div>
  )
}

export default App
