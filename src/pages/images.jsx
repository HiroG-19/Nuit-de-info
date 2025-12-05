import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import confetti from "canvas-confetti";
import '../css/Images.css';
import Chat from '../assets/images/chat.jpg';
import Lion from '../assets/images/lion.jpg';
import Lagoon from '../assets/images/lagoon.jpg';
import Montagnes from '../assets/images/montagnes.jpg';
import Chien from '../assets/images/chien.jpg';

const allImages = [Chat, Lion, Lagoon, Montagnes, Chien];
const userImages = [Chat, Lion]; // images correctes choisies à l'inscription

function Images() {
    const navigate = useNavigate();
    const [selected, setSelected] = useState([]);

    // Mélange une seule fois au chargement
    const displayImages = useMemo(() => {
        const shuffled = [...allImages].sort(() => Math.random() - 0.5);
        return shuffled;
    }, []);

    const toggleSelect = (img) => {
        setSelected((prev) =>
            prev.includes(img)
                ? prev.filter((i) => i !== img)
                : [...prev, img]
        );
    };

    const handleLogin = () => {
        const isCorrect =
            userImages.every((img) => selected.includes(img)) &&
            selected.length === userImages.length;

        if (isCorrect) {
            confetti({ particleCount: 200, spread: 70 });
            setTimeout(() => navigate("/home"), 800);
        } else {
            alert("Mauvaise sélection !");
        }
    };

    return (
        <div>
            <h1>Connexion par images</h1>
            <div className='container'>
                {displayImages.map(img => (
                    <img key={img} src={img} alt="" onClick={() => toggleSelect(img)} className={`image ${selected.includes(img) ? 'selected' : ''}`} />))}
            </div>
            <button onClick={handleLogin}>Se connecter</button>
        </div>
    );
}

export default Images;
