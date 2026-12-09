import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './site.css';

const root = document.getElementById('root');
const app = <App />;

// Production HTML is pre-rendered using React for search engines.
// Hydration activates menus, copy-address buttons, and animations.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
