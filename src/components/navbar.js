const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
];

export function Navbar() {
    return `
        <nav class="navbar">
            <a href="#" class="logo">MEOR.</a>
            
            <ul class="nav-links">
                ${navLinks.map(link => `
                    <li><a href="${link.href}">${link.label}</a>
                </li>
                    `).join('')}
            </ul>           
        </nav>
    `
}