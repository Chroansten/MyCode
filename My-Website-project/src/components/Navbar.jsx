/* trunk-ignore-all(prettier) */
/* trunk-ignore-all(prettier) */

import { Routes, Route, Link } from 'react-router-dom'
import Home from './Home.jsx'
import About from './About.jsx'
import Anime from './Anime/Animemain.jsx'
import React, { useState } from 'react';
export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <main>
        <div>
                <nav className="navbar">
                <div className="logo">ChronTrish</div>

                <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
                    &#9776;
                </div>

                <ul className={`nav-links ${isOpen ? 'open' : ''}`}>
                    <li><Link to="/Home" onClick={() => setIsOpen(false)}> Home</Link></li>
                    <li><Link to="/About" onClick={() => setIsOpen(false)}> About</Link></li>
                    <li><Link to="/Anime" onClick={() => setIsOpen(false)}> Anime</Link></li>
                    <li><Link to="/Contact Us" onClick={() => setIsOpen(false)}> Contact us</Link></li>
                </ul>
                </nav>

                <Routes>
                <Route path="/Home" element={<Home />} />
                <Route path="/About" element={<About />} />
                <Route path="/Anime" element={<Anime />} />
                <Route path="/Contact Us" element={<Anime />} />
            </Routes>
            </div>
        </main>
        );
    }