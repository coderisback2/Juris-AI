import "../styles/cards.css"

function RecentCases(){

return(

<div className="card">

<h3>📚 Recent Similar Cases</h3>

<div className="caseList">

<div className="caseCardItem">

<div className="caseHeader">
<span className="caseTitle">Online Banking Fraud</span>
<span className="caseStatus win">Won</span>
</div>

<p className="caseCourt">Delhi High Court</p>

<div className="similarityBar">
<div className="similarityFill"></div>
</div>

<span className="similarityText">Similarity: 76%</span>

</div>


<div className="caseCardItem">

<div className="caseHeader">
<span className="caseTitle">Credit Card Scam</span>
<span className="caseStatus pending">Pending</span>
</div>

<p className="caseCourt">Mumbai District Court</p>

<div className="similarityBar">
<div className="similarityFill"></div>
</div>

<span className="similarityText">Similarity: 69%</span>

</div>


<div className="caseCardItem">

<div className="caseHeader">
<span className="caseTitle">Rental Deposit Dispute</span>
<span className="caseStatus lost">Lost</span>
</div>

<p className="caseCourt">Bangalore Civil Court</p>

<div className="similarityBar">
<div className="similarityFill"></div>
</div>

<span className="similarityText">Similarity: 82%</span>

</div>

</div>

</div>

)

}

export default RecentCases