import React from 'react';
import {createRoot} from 'react-dom/client';
import ProjetoUniversal from './shared/ProjetoUniversal';
import './style.css';
function App(){return <main><header><p>IFMA · Aula 05</p><h1>Laboratório Web e Mobile</h1><p>O mesmo componente em duas instâncias independentes.</p></header><div className="comparacao"><section><h2>Web</h2><ProjetoUniversal/></section><section className="mobile"><h2>Prévia móvel (navegador)</h2><ProjetoUniversal/></section></div><p>Esta prévia não é um emulador Android/iOS.</p></main>;}
const root=document.getElementById('root');if(!root)throw new Error('Raiz ausente');createRoot(root).render(<App/>);
