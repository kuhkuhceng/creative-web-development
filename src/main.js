import './style.css';
import { Navbar } from './components/navbar.js'
import { setupStagger } from './animations/stagger.js';

document.querySelector('#app').innerHTML = `
  ${Navbar()}
`

setupStagger('.nav-links li');