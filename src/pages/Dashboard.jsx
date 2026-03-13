import { useState } from "react"

import Sidebar from "../components/Sidebar"
import IssueInput from "../components/IssueInput"
import CaseAnalysis from "../components/CaseAnalysis"
import RecentCases from "../components/RecentCases"
import ProcessGuide from "../components/ProcessGuide"
import DocumentGenerator from "../components/DocumentGenerator"
import LawyerPanel from "../components/LawyerPanel"
import "../styles/layout.css"

function Dashboard(){

const [open,setOpen] = useState(false)

return(

<div className="appLayout">

<div className={`sidebarWrapper ${open ? "open" : ""}`}>
<Sidebar/>
</div>

<div className={`mainContent ${open ? "shifted" : ""}`}>

<button
className="floatingToggle"
onClick={()=>setOpen(!open)}
>

<div className={`hamburger ${open ? "active" : ""}`}>
<span></span>
<span></span>
<span></span>
</div>

<div className="scaleIcon">⚖</div>

</button>

<div className="heroTitle">

<h1 className="mainTitle">
⚖ JurisAI Legal Assistant
</h1>

<p className="heroSubtitle">
AI powered legal assistance for understanding your case
</p>

</div>

<IssueInput/>

<div className="grid">

<CaseAnalysis/>

<RecentCases/>

</div>

<ProcessGuide/>

<DocumentGenerator/>

<LawyerPanel/>

</div>

</div>

)

}

export default Dashboard