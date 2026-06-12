import { useState } from "react";
import Square from './Square';
import "./TicTacToe.css";

function  TicTacToe()
{
    const [squares,setSquares]=useState(Array(9).fill(""));
    const [xIsNext,setXIsNext]=useState(true);

    const winner=calculateWin(squares);
    const isDraw=!winner && squares.every((square)=>square !=="");
    let status;
    if (winner)
    {
        status=`Winner : ${winner} `;
    }else if(isDraw)
        {
        status="Match Draw";

    }
    else{
        status=`Player turn :${xIsNext? "X" :"O" }`;
    }
    function handleClick(index)
    {
         
        if (squares[index] || winner) return;
        const nextSquares=[...squares];
        nextSquares[index]=xIsNext ? "X" : "O";

        setSquares(nextSquares);
        setXIsNext(!xIsNext);

    }
    function handleReset()
    {
        setSquares(Array(9).fill(""));
        setXIsNext(true);
    }
    function calculateWin(squares){
        const lines=[
            [0,1,2],[3,4,5],[6,7,8],
            [0,3,6],[1,4,7],[2,5,8],
            [0,4,8],[2,4,6]
        ];
        for (let i=0;i<lines.length;i++)
        {
            const [a,b,c]=lines[i];

            if(squares[a] && squares[b] ===squares[b] && squares[a]===squares[c])
            {
                return squares[a];
            }
        }
        return null;
    }
    return(
<div className="game-container">
            <h1>Tic Tac Toe Game</h1>
            
            <h2>{status}</h2>
            <div className="board">
                {squares.map((square,index)=>{
                   return( <Square  
                     key={index} value={square} onSquareClick={()=>handleClick(index)}
                    />
                   );
                })
                }
            </div>
            <button className="reset-btn" onClick={handleReset}>Reset Game</button>
            </div>
    );

}
export default TicTacToe;