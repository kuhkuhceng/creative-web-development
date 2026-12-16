import './style.css';
import { Navbar } from './components/navbar.js'

document.querySelector('#app').innerHTML = `
  ${Navbar()}
`