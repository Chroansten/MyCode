import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <>
  
  <Reactsss/>
  </>

)

function Reactsss(){
  return(
    <>
    <Header/>
    <div>
    
        <div>
          <h1> Why i Like React </h1>
        <ol> 
  
          <li>Clean</li>
          <li>Organize</li>
          <li>Consistent</li>
      
        </ol>
        </div>
    </div>
    <MainComponent/>
    <Footer/>

    </>
  )
}


function MainComponent(){
  return(
    <main>
        <h1> Why everyone loves Reactjs?</h1>
        <ol>
          <li> Because its fun </li>
          <li> Its hard </li>
        </ol>

    </main>
  )
}
function Header(){

  return(

      <header>
        <img src="/src/assets/react.svg" width='40px'/>
        <nav>
          <ul className="nav-list">
            <li>Home</li>
            <li>Pricing</li>
            <li>Contact</li>
            <li>About</li>
          </ul>
        </nav>
      </header>
  )
}

function Footer(){
  return(
    <footer>
      <small>© 2025 Cala's development. All rights reserved.</small>
    </footer>
  )
}