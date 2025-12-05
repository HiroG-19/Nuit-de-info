import { useState } from "react";
import { useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import '../css/corps.css';
import imageCorps from '../assets/images/corps.jpg';

localStorage.setItem("bodyProfile", JSON.stringify({
    taille: 175,
    poids: 70,
    yeux: "marron",
    groupeSanguin: "O+"
}));

localStorage.setItem("bodyProfile", JSON.stringify({
    taille: 165,
    poids: 62,
    yeux: "bleu",
    groupeSanguin: "A+"
}));

localStorage.setItem("bodyProfile", JSON.stringify({
    taille: 190,
    poids: 85,
    yeux: "vert",
    groupeSanguin: "A-"
}));

function Corps() {
    const navigate = useNavigate();

    const [taille, setTaille] = useState("");
    const [poids, setPoids] = useState("");
    const [yeux, setYeux] = useState("");
    const [groupe, setGroupe] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = () => {
        const saved = JSON.parse(localStorage.getItem("bodyProfile"));

        if (!saved) {
            setMessage("Aucun profil enregistré !");
            return;
        }

        const isCorrect =
            parseInt(taille) === saved.taille &&
            parseInt(poids) === saved.poids &&
            yeux === saved.yeux &&
            groupe === saved.groupeSanguin;

        if (isCorrect) {
            confetti({ particleCount: 200, spread: 70 });
            setMessage("Connexion réussie ! 🎉");

            setTimeout(() => {
                navigate("/home");
            }, 1000);
        } else {
            setMessage("Informations incorrectes, réessayez !");
        }
    };

    return (
        <>
            <h1>Connexion par profil corporel</h1>
            <div className="corps-container">

                <div className="corps-flex">
                    <img src={imageCorps} alt="Corps humain" className="corps-image" />

                    <div className="corps-fields">
                        <input type="number" placeholder="Taille (cm)" onChange={e => setTaille(e.target.value)} />
                        <input type="number" placeholder="Poids (kg)" onChange={e => setPoids(e.target.value)} />

                        <select onChange={e => setYeux(e.target.value)}>
                            <option>Couleur des yeux</option>
                            <option value="marron">Marron</option>
                            <option value="bleu">Bleu</option>
                            <option value="vert">Vert</option>
                        </select>

                        <select onChange={e => setGroupe(e.target.value)}>
                            <option>Groupe sanguin</option>
                            <option value="A+">A+</option>
                            <option value="A-">A-</option>
                            <option value="O+">O+</option>
                            <option value="O-">O-</option>
                        </select>

                        <button className="button-corps" onClick={handleSubmit}>Se connecter</button>

                        {message && <p className={`message ${message.includes("réussie") ? "success" : "error"}`}>{message}</p>}
                    </div>
                </div>
            </div>
        </>
    );

}

export default Corps;
