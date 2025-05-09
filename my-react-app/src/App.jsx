import Header from './Header.jsx'
import Footer from './Footer.jsx'
import Food from './Food.jsx'
import Card from './Card.jsx'
import Button from './Button.jsx'
import UserGreeting from './UserGreeting.jsx'
import List from './List.jsx'
function App() {
  return(
    <>

      <Header/>
      <Food/>
      <Card/>
      <Card/>
      <Card/>
      <Card/>
      <UserGreeting isLoggedIn={true} username = "d"/>
      <List/>
      <Button/>
      <Footer/>
  
    </>
  );
}
export default App
