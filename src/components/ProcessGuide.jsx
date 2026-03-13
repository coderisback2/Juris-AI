import "../styles/cards.css"

function ProcessGuide(){

return(

<div className="card processCard">

<h3>📋 Legal Process Guide</h3>

<div className="processSteps">

<div className="processStep">
<div className="stepNumber">1</div>
<div>
<h4>Gather Evidence</h4>
<p>Collect all relevant documents and proof related to the case.</p>
</div>
</div>

<div className="processStep">
<div className="stepNumber">2</div>
<div>
<h4>Send Legal Notice</h4>
<p>Send a formal legal notice to the opposing party.</p>
</div>
</div>

<div className="processStep">
<div className="stepNumber">3</div>
<div>
<h4>Wait for Response</h4>
<p>Usually the party gets 15 days to respond.</p>
</div>
</div>

<div className="processStep">
<div className="stepNumber">4</div>
<div>
<h4>File Complaint</h4>
<p>If unresolved, file a complaint in the appropriate court.</p>
</div>
</div>

<div className="processStep">
<div className="stepNumber">5</div>
<div>
<h4>Attend Court Hearings</h4>
<p>Submit evidence and attend hearings during the trial.</p>
</div>
</div>

</div>

</div>

)

}

export default ProcessGuide