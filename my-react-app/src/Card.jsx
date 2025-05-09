import Pfpic from './assets/vrchat.png'

function Card(){

    return( 
        <div className="card">
            <img className="card-image" src={Pfpic} width="150" height="150" alt="profile picture"></img>
            <h2 className ="card-title">ChronTrish </h2>
            <p className ="card-text">  I am a OJT STUDENT</p>
        </div>
    );
}
export default Card