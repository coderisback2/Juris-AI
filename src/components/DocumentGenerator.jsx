import { useState } from "react";
import "../styles/cards.css";

function DocumentGenerator(){

const [preview,setPreview] = useState(false)

return(

<div className="card">

<h3>Generate Legal Documents</h3>

<div className="docGrid">

<div className="docCard">
<h4>📄 Legal Notice</h4>
<p>Send a formal legal warning to the opposite party.</p>
<button onClick={()=>setPreview(true)}>
Preview Document
</button>
</div>

<div className="docCard">
<h4>🚓 FIR Draft</h4>
<p>Create a draft for filing a First Information Report.</p>
<button onClick={()=>setPreview(true)}>
Preview Document
</button>
</div>

<div className="docCard">
<h4>📜 Affidavit</h4>
<p>Generate a sworn legal statement document.</p>
<button onClick={()=>setPreview(true)}>
Preview Document
</button>
</div>

<div className="docCard">
<h4>⚖ Complaint</h4>
<p>Prepare a legal complaint for court filing.</p>
<button onClick={()=>setPreview(true)}>
Preview Document
</button>
</div>

</div>

{/* Modal */}

{preview && (

<div className="modalOverlay">

<div className="modalBox">

<h3>Legal Notice Draft</h3>

<p>
This is a preview of the generated legal notice...
</p>

<button onClick={()=>setPreview(false)}>
Close
</button>

</div>

</div>

)}

</div>

)

}

export default DocumentGenerator