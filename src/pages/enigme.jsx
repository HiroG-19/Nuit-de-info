import { useState } from "react";
import { useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import '../css/enigme.css';

function Enigme() {
  const navigate = useNavigate();

  // Exemple d'énigmes
  const enigmes = [
    { question: "Je suis toujours devant toi, mais jamais vu. Qui suis-je ?", reponse: "futur" },
    { question: "Je suis plein de trous, mais je retiens l’eau. Qui suis-je ?", reponse: "éponge" }
  ];

  const [reponses, setReponses] = useState(Array(enigmes.length).fill(""));
  const [message, setMessage] = useState("");

  const handleChange = (index, value) => {
    const newReponses = [...reponses];
    newReponses[index] = value.toLowerCase().trim();
    setReponses(newReponses);
  };

  const handleSubmit = () => {
    const saved = JSON.parse(localStorage.getItem("enigmesProfile")) || enigmes;

    const isCorrect = saved.every((e, i) => reponses[i] === e.reponse.toLowerCase());

    if (isCorrect) {
      confetti({ particleCount: 200, spread: 70 });
      setMessage("Connexion réussie ! 🎉");
      setTimeout(() => navigate("/home"), 1000);
    } else {
      setMessage("Certaines réponses sont incorrectes, réessayez !");
    }
  };

  return (
    <>
      <h1>Connexion par énigmes</h1>
      <div className="enigme-container">

        {enigmes.map((e, i) => (
          <div key={i} className="enigme-block">
            <p>{e.question}</p>
            <input
              type="text"
              placeholder="Votre réponse"
              value={reponses[i]}
              onChange={(evt) => handleChange(i, evt.target.value)}
            />
          </div>
        ))}

        <button className="button-enigme" onClick={handleSubmit}>Se connecter</button>

        {message && <p className={`message ${message.includes("réussie") ? "success" : "error"}`}>{message}</p>}
      </div>
    </>
  );
}

export default Enigme;
