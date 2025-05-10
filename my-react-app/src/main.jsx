import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import  Header from "./Header.jsx"
import Footer from "./Footer.jsx"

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