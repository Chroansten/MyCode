import PropTypes from 'prop-types'; 

function UserGreeting(props){
    const welcomeMessage = <h2 className="welcome-message"> WELCOME {props.username} </h2>
    const loginPrompt = <h2 className="login-prompt"> Please Log in to continue </h2>

    return (props.isLoggedIn ? welcomeMessage : loginPrompt);
   /* if (props.isLoggedIn){
        return <h2 className="welcome-message">WELCOME {props.username} </h2>
    }
    else{
        return <h2 className="login-prompt">Please Log in  to continue </h2>
    }

    */
}
UserGreeting.propTypes = {
    isLoggedIn: PropTypes.bool,
    username: PropTypes.string,
};

UserGreeting.defaultProps = {
    isLoggedIn: false,
    username: "Guest",
};
export default UserGreeting
