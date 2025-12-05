import imageSuccess from '../assets/images/success.jpg';
import '../css/success.css';

function Success() {
    return (
        <>
            <h1>Bienvenue sur votre compte !</h1>
            <p>Vous vous êtes connecté(e) avec succès.</p>
            <img src={imageSuccess} alt="Success" />
        </>
    );
}

export default Success;