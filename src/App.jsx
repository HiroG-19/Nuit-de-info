import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './css/App.css';
import Selection from './pages/selection.jsx';
import Connexion from './pages/connexion.jsx';
import Inscription from './pages/inscription.jsx';
import Enigme from './pages/enigme.jsx';
import Corps from './pages/corps.jsx';
import Images from './pages/images.jsx';
import Success from './pages/success.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Selection />} />
        <Route path="/connexion" element={<Connexion />} />
        <Route path="/inscription" element={<Inscription />} />
        <Route path="/enigme" element={<Enigme />} />
        <Route path="/corps" element={<Corps />} />
        <Route path="/images" element={<Images />} />
        <Route path="/home" element={<Success />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
