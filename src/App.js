import React, { useState } from "react";
import "./App.css";

/* REAL SUDOKU PUZZLE */
const puzzle = [
[5,3,"","",7,"","","",""],
[6,"","",1,9,5,"","",""],
["",9,8,"","","","",6,""],
[8,"","","",6,"","","",3],
[4,"","",8,"",3,"","",1],
[7,"","","",2,"","","",6],
["",6,"","","","",2,8,""],
["","","",4,1,9,"","",5],
["","","","",8,"","",7,9]
];

/* SOLUTION */
const solution = [
[5,3,4,6,7,8,9,1,2],
[6,7,2,1,9,5,3,4,8],
[1,9,8,3,4,2,5,6,7],
[8,5,9,7,6,1,4,2,3],
[4,2,6,8,5,3,7,9,1],
[7,1,3,9,2,4,8,5,6],
[9,6,1,5,3,7,2,8,4],
[2,8,7,4,1,9,6,3,5],
[3,4,5,2,8,6,1,7,9]
];

function App() {

const [board,setBoard]=useState(puzzle.map(row=>[...row]));
const [selected,setSelected]=useState(null);
const [message,setMessage]=useState("");

const handleChange=(r,c,val)=>{

if(puzzle[r][c]!== "") return; // block clue editing

if(!/^[1-9]?$/.test(val)) return;

const newBoard=[...board];
newBoard[r][c]=val;
setBoard(newBoard);

};

const checkGame=()=>{

for(let r=0;r<9;r++){
for(let c=0;c<9;c++){
if(Number(board[r][c])!==solution[r][c]){
setMessage("❌ Not solved yet");
return;
}
}
}

setMessage("🎉 Sudoku Completed!");

};

const resetGame=()=>{
setBoard(puzzle.map(row=>[...row]));
setMessage("");
};

return (

<div className="app">

<h1>🧩 Modern Sudoku</h1>

<div className="grid">

{board.map((row,r)=>
row.map((cell,c)=>{

const isClue=puzzle[r][c]!=="";
const isSelected=selected && selected.row===r && selected.col===c;
const highlightRowCol=selected && (selected.row===r || selected.col===c);
const wrong=cell!=="" && Number(cell)!==solution[r][c] && !isClue;

return(

<input
key={`${r}-${c}`}
value={cell}
disabled={isClue}
onClick={()=>setSelected({row:r,col:c})}
onChange={(e)=>handleChange(r,c,e.target.value)}
className={`cell
${isClue?"clue":""}
${isSelected?"selected":""}
${highlightRowCol?"highlight":""}
${wrong?"wrong":""}`}
/>

);

})
)}

</div>

<div className="buttons">
<button onClick={checkGame}>Check</button>
<button onClick={resetGame}>Reset</button>
</div>

<p>{message}</p>

</div>

);

}

export default App;
