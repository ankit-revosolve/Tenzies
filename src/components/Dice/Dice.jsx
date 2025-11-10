import "./Dice.css"

function Dice({number,isFreezed,handleClick,id}) {
  return (
    <button onClick={()=>handleClick(id,number)} disabled={isFreezed? true:false} className={`dice ${isFreezed ? "on": ""}`}>{number}</button>
  )
}

export default Dice