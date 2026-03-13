import "../styles/cards.css"

function LawyerPanel(){

return(

<div className="card">

<h3>👨‍⚖ Connect With a Lawyer</h3>

<div className="lawyerGrid">

<div className="lawyerCard">

<h4>Rahul Sharma</h4>

<p>Cyber Law Specialist</p>

<p className="lawyerExp">Experience: 8 years</p>

<button className="consultBtn">
Request Consultation
</button>

</div>

<div className="lawyerCard">

<h4>Anita Mehta</h4>

<p>Family Law Expert</p>

<p className="lawyerExp">Experience: 6 years</p>

<button className="consultBtn">
Request Consultation
</button>

</div>

</div>

</div>

)

}

export default LawyerPanel