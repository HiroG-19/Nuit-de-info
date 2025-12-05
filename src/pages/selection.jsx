import { Link } from 'react-router-dom';
import '../css/selection.css';

function Selection() {
    return (
        <div>
            <h1>Page de Sélection</h1>
            <div className='flex-container'>
                <Link to="/inscription">
                    <div className="box">
                        <h2>Inscription</h2>
                    </div>
                </Link>
                <br />
                <Link to="/connexion">
                    <div className="box">
                        <h2>Connexion</h2>
                    </div>
                </Link>
            </div>
        </div>
    );
}

export default Selection;