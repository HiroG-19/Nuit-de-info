import '../css/connexion.css';
import Button from '../components/button.jsx';
import { useNavigate } from 'react-router-dom';

function Connexion() {
    const navigate = useNavigate();

    function spinRoulette() {
        const roulette = document.getElementById("roulette");

        if (!roulette) return;

        // Reset instantané
        roulette.style.transition = "none";
        roulette.style.transform = "rotate(0deg)";

        setTimeout(() => {
            roulette.style.transition = "transform 4s cubic-bezier(.17,.67,.14,1.03)";

            const titres = ["Énigme de sécurité", "Corps humain", "Images"];
            const optionChoisie = Math.floor(Math.random() * titres.length);

            const angleParOption = 360 / titres.length;
            const randomOffset = Math.floor(Math.random() * angleParOption);
            const tours = 360 * 5;

            const angleFinal = tours + (optionChoisie * angleParOption) + randomOffset;
            roulette.style.transform = `rotate(${angleFinal}deg)`;

            // Afficher le résultat et naviguer
            setTimeout(() => {
                document.getElementById("resultat").textContent =
                    "Résultat : " + titres[optionChoisie];

                if (titres[optionChoisie] === 'Énigme de sécurité') {
                    navigate('/enigme');
                } else if (titres[optionChoisie] === 'Corps humain') {
                    navigate('/corps');
                } else if (titres[optionChoisie] === 'Images') {
                    navigate('/images');
                }

            }, 4000);

        }, 100);
    }

    return (
        <>
            <h1>Page de Connexion</h1>

            <div className='center'>
                <div className='all-roulette'>
                    <div className="arrow"></div>

                    <div className="roulette-container">
                        <div id="roulette" className="roulette">
                            <div className="option-enigme" style={{ transform: "rotate(0deg) translate(60px) rotate(0deg)" }}>
                                Énigme de sécurité
                            </div>
                            <div className="option-corps" style={{ transform: "rotate(120deg) translate(60px) rotate(-120deg)" }}>
                                Corps humain
                            </div>
                            <div className="option-images" style={{ transform: "rotate(240deg) translate(60px) rotate(-240deg)" }}>
                                Images
                            </div>
                        </div>
                    </div>

                    <Button onClick={spinRoulette} text="Tourner !" />

                    <p id="resultat" className='resultat'></p>
                </div>
            </div>
        </>
    )
}

export default Connexion;
