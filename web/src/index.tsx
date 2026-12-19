import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

// CSS do mapa vem do pacote instalado (mesma versão do JS), não de CDN.
import 'leaflet/dist/leaflet.css';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);

