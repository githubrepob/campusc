import React, { useState } from "react";
import { Navbar } from '../../Components';

function TicTacToe(){
  const [board, setBoard] = useState(Array(9).fill(null));
  const [x, setX] = useState(true);
  const winnerLines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const winner = winnerLines.map(l=>{
    const [a,b,c]=l; return board[a] && board[a]===board[b] && board[a]===board[c] ? board[a]: null;
  }).find(Boolean);
  const click = (i)=>{
    if(board[i] || winner) return;
    const next = board.slice(); next[i] = x ? "X" : "O";
    setBoard(next); setX(!x);
  };
  const reset = ()=>{ setBoard(Array(9).fill(null)); setX(true); };

  return (
    <div className="glass p-4 rounded">
      <div className="mb-2 text-white">{winner ? `Winner: ${winner}` : `Turn: ${x? "X":"O"}`}</div>
      <div className="grid grid-cols-3 gap-2 w-48">
        {board.map((v,i)=>(
          <button key={i} className="glass h-14 w-14 text-xl text-white" onClick={()=>click(i)}>{v}</button>
        ))}
      </div>
      <button className="btn mt-3" onClick={reset}>Reset</button>
    </div>
  );
}

function Pomodoro(){
  const [seconds, setSeconds] = useState(25*60);
  const [running, setRunning] = useState(false);
  React.useEffect(()=>{
    if(!running) return;
    const id = setInterval(()=> setSeconds(s=> s>0? s-1 : 0), 1000);
    return ()=> clearInterval(id);
  },[running]);
  const fmt = (s)=> `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
  return (
    <div className="glass p-4 rounded">
      <div className="text-4xl mb-3 text-white">{fmt(seconds)}</div>
      <div className="flex gap-2">
        <button className="btn" onClick={()=> setRunning(true)}>Start</button>
        <button className="btn" onClick={()=> setRunning(false)}>Pause</button>
        <button className="btn" onClick={()=> { setSeconds(25*60); setRunning(false);} }>Reset</button>
      </div>
    </div>
  );
}

export default function Games(){
  return (
    <div>
      <Navbar/>
      <div className="container mx-auto p-4 grid md:grid-cols-2 gap-4">
        <div>
          <h2 className="text-2xl font-bold mb-4 text-white">Tic Tac Toe</h2>
          <TicTacToe/>
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-4 text-white">Focus Timer (Pomodoro)</h2>
          <Pomodoro />
        </div>
      </div>
    </div>
  );
}
