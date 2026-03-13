import { useState } from "react"
import "../styles/cards.css"

function IssueInput(){
const [loading,setLoading] = useState(false)
const analyzeCase = () => {

setLoading(true)

setTimeout(()=>{

setLoading(false)

},2000)

}
return(

<div className="issueCard">

<h2>⚖ Describe Your Legal Problem</h2>

<p className="issueSub">
Explain your issue in simple language and JurisAI will analyze the case.
</p>

<textarea
className="issueBox"
placeholder="Example: My landlord is not returning my security deposit"
/>

<button className="analyzeButton" onClick={analyzeCase}>
🔍 Analyze Case
</button>
{loading && (
<div className="aiLoader">
⚖ AI analyzing your case...
</div>
)}
</div>

)

}

export default IssueInput