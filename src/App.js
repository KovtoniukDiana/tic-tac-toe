import React, {useState} from 'react'

export default function App() {

  const [cells, setCells] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const handleClick = (index) => {

    if (cells[index]) return;

    let newArr = [...cells];

    if(xIsNext) {

      setXIsNext(false);

      setCells(() => {
        newArr[index] = 'X';

        return (newArr);
      });
    }

    if(!xIsNext) {
      setXIsNext(true);
      setCells(() => {
        newArr[index] = 'O';

        return (newArr);
      });
    }

  }

  const getWinner = () => {
    
  }


  return (
    <div className='wrapper'>
      <div className='grid'>  
        {cells.map((el, index) => (
          <button key={index} onClick={() => handleClick(index)} > 
            {el} 
          </button>
        ))}
      </div>

      <span>ПЕРЕМОЖЕЦЬ:</span>
    </div>
  )
}
  