import "../styles/StatusStyle.css"

function CourseStatus({status})
{
 return(
  <p className={`status-${status.toLowerCase().replaceAll(" " , "-")}`}> Status: {status}</p>
 )
}

export default CourseStatus