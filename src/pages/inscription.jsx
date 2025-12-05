import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import '../css/inscription.css';
import Chat from '../assets/images/chat.jpg';
import Lion from '../assets/images/lion.jpg';
import Lagoon from '../assets/images/lagoon.jpg';
import Montagnes from '../assets/images/montagnes.jpg';
import Chien from '../assets/images/chien.jpg';

const allImages = [Chat, Lion, Lagoon, Montagnes, Chien];

function Inscription() {
  const navigate = useNavigate();

  // ----- Profil corporel -----
  const [taille, setTaille] = useState("");
  const [poids, setPoids] = useState("");
  const [yeux, setYeux] = useState("");
  const [groupe, setGroupe] = useState("");

  // ----- Images -----
  const [selectedImages, setSelectedImages] = useState([]);
  const displayImages = useMemo(() => allImages.sort(() => Math.random() - 0.5), []);

  const toggleSelectImage = (img) => {
    setSelectedImages(prev =>
      prev.includes(img) ? prev.filter(i => i !== img) : [...prev, img]
    );
  };

  // ----- Énigmes -----
  const [enigmes, setEnigmes] = useState([
    { question: "", reponse: "" },
    { question: "", reponse: "" },
  ]);

  const handleChangeEnigme = (index, field, value) => {
    const newEnigmes = [...enigmes];
    newEnigmes[index][field] = value;
    setEnigmes(newEnigmes);
  };

  const handleAddEnigme = () => {
    setEnigmes([...enigmes, { question: "", reponse: "" }]);
  };

  // ----- Sauvegarde -----
  const handleSubmit = () => {
    // Vérifier que les champs sont remplis
    if (!taille || !poids || !yeux || !groupe || selectedImages.length === 0 || enigmes.some(e => !e.question || !e.reponse)) {
      alert("Veuillez remplir tous les champs et sélectionner vos images.");
      return;
    }

    // Sauvegarde dans localStorage
    const bodyProfile = { taille: parseInt(taille), poids: parseInt(poids), yeux, groupeSanguin: groupe };
    localStorage.setItem("bodyProfile", JSON.stringify(bodyProfile));
    localStorage.setItem("imagesProfile", JSON.stringify(selectedImages));
    localStorage.setItem("enigmesProfile", JSON.stringify(enigmes));

    alert("Inscription réussie !");
    navigate("/"); // Redirection vers la page de connexion principale
  };

  return (
    <div className="inscription-container">
      <h1>Inscription</h1>

      {/* Profil corporel */}
      <h2>Profil corporel</h2>
      <input type="number" placeholder="Taille (cm)" className="input-inscription" onChange={e => setTaille(e.target.value)} />
      <input type="number" placeholder="Poids (kg)" className="input-inscription" onChange={e => setPoids(e.target.value)} />
      <select className="select-inscription" onChange={e => setYeux(e.target.value)}>
        <option>Couleur des yeux</option>
        <option value="marron">Marron</option>
        <option value="bleu">Bleu</option>
        <option value="vert">Vert</option>
      </select>
      <select className="select-inscription" onChange={e => setGroupe(e.target.value)}>
        <option>Groupe sanguin</option>
        <option value="A+">A+</option>
        <option value="A-">A-</option>
        <option value="O+">O+</option>
        <option value="O-">O-</option>
      </select>

      {/* Images */}
      <h2>Choisissez vos images</h2>
      <div className="images-container">
        {displayImages.map(img => (
          <img
            key={img}
            src={img}
            alt=""
            className={selectedImages.includes(img) ? "image selected" : "image"}
            onClick={() => toggleSelectImage(img)}
          />
        ))}
      </div>

      {/* Énigmes */}
      <h2>Énigmes de sécurité</h2>
      {enigmes.map((e, i) => (
        <div key={i} className="enigme-block">
          <input
            type="text"
            placeholder={`Question ${i + 1}`}
            value={e.question}
            className="input-inscription"
            onChange={evt => handleChangeEnigme(i, "question", evt.target.value)}
          />
          <input
            type="text"
            placeholder={`Réponse ${i + 1}`}
            value={e.reponse}
            className="input-inscription"
            onChange={evt => handleChangeEnigme(i, "reponse", evt.target.value)}
          />
        </div>
      ))}
      <button className="button-inscription" onClick={handleAddEnigme}>Ajouter une énigme</button>

      <button className="submit-btn button-inscription" onClick={handleSubmit}>S'inscrire</button>
    </div>
  );
}

export default Inscription;
