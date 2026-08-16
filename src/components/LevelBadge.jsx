import "../styles/LevelBadge.css" 

function LevelBadge({level})
{


  return(
    <p className={`level-${level.toLowerCase()}`}>Level : {level}</p>

  )
}

export default LevelBadge