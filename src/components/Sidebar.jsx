import { useState } from "react"
import { Home, Folder, Book, FileText, Users, Settings, Menu } from "lucide-react"

import "../styles/layout.css"

function Sidebar(){

const [active,setActive] = useState("Dashboard")
const [collapsed,setCollapsed] = useState(false)

const analyzeCase = () => {
  setLoading(true)

  setTimeout(()=>{
    setLoading(false)
  },2000)
}

const menuItems = [
{ name:"Dashboard", icon:<Home size={18}/> },
{ name:"My Cases", icon:<Folder size={18}/> },
{ name:"Legal Sections", icon:<Book size={18}/> },
{ name:"Documents", icon:<FileText size={18}/> },
{ name:"Lawyers", icon:<Users size={18}/> },
{ name:"Settings", icon:<Settings size={18}/> }
]

return(

<div className={`sidebar ${collapsed ? "collapsed" : ""}`}>

<div className="sidebarTop">

<h2 className="logo">⚖ JurisAI</h2>

<button
className="collapseBtn"
onClick={()=>setCollapsed(!collapsed)}
>
<Menu size={18}/>
</button>

</div>

<nav className="menu">

{menuItems.map((item)=>(

<div
key={item.name}
className={`menuItem ${active===item.name ? "active" : ""}`}
onClick={()=>setActive(item.name)}
>

<span className="menuIcon">{item.icon}</span>

<span className="menuText">{item.name}</span>

</div>

))}

</nav>

</div>

)

}

export default Sidebar