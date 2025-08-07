import { createRoot } from 'react-dom/client'
import './index.css'

createRoot(document.getElementById('root')).render(
  <>
  <Reactsss/>
  </>

)

function Reactsss(){
  return(
    <>
    <Header/>
    <Listing/>
    </>
  )
}


function Header(){
  return(
    <>
    <div className="Div1">
      <header className="headers">
        <img className="Image" src="/src/assets/react.svg"/>
      </header>
        <h1 className="Header1"> React Facts</h1>
     </div>
    </>
  )
}

function Listing(){
    return(
        <>
            <h1> Fun Facts about React</h1>
            <ul className='ul-design'>
                <li className="list-design"> Was First Released in 2013 </li>
                <li className="list-design"> Was originally created by Jordan walke </li>
                <li className="list-design">Has well over 200K stars on Github</li>
                <li className="list-design">Is maintained by Meta</li>
                <li className="list-design"> Powers thousands of enterprise apps including mobile apps </li>
        </ul>
        </>
    )
}
