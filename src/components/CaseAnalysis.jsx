import "../styles/cards.css"

function CaseAnalysis(){

return(

<div className="card caseCard">

<h3>⚖ Case Analysis</h3>

<div className="caseGrid">

<div className="caseItem">
<span>Case Type</span>
<strong>Civil Dispute</strong>
</div>

<div className="caseItem">
<span>Section</span>
<strong>Contract Act</strong>
</div>

<div className="caseItem">
<span>Recommended Court</span>
<strong>District Court</strong>
</div>

<div className="caseItem">
<span>Success Chance</span>
<strong>Medium</strong>
</div>

</div>

<div className="successBar">
<div className="successFill"></div>
</div>

<p className="successPercent">Success Probability: 70%</p>

</div>

)

}

export default CaseAnalysis