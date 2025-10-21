import React from 'react';
import ReactDOM from 'react-dom/client';

const heading =
  <div>
    <h1>Hello World!</h1>
    <p>This is an example page.</p>
  </div>

const rootNode = document.getElementById('app');
ReactDOM.createRoot(rootNode!).render(heading);

fetch("/api/tryme").then(v => v.text()).then(txt => console.log(`Message from the backend: "${txt}"`));
