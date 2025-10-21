import React from "react";
import './footer.css';
import {FaFacebookF} from 'react-icons/fa'
import {FiInstagram} from 'react-icons/fi'
import {IoLogoTwitter} from 'react-icons/io'
function Footer() {
    return (
        <footer>
            <a href="#" className="footer_logo">EGATOR</a>
            <ul className="permalinks">
                <li><a href="#">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#experience">Experience</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#portfolio">portfolio</a></li>
                <li><a href="#testimonials">Testimonials</a></li>
                <li><a href="#contact">Contacts</a></li>
            </ul>
            <div className="footer_socials">
                <a href="https://facebook.com" target="_blank"><FaFacebookF/></a>
                <a href="https://instagram.com" target="_blank"><FiInstagram/></a>
                <a href="https://twitter.com" target="_blank"><IoLogoTwitter/></a>
            </div>
            <div className="footer_copyright">
                <small>&copy; EGATOR Tutorials All rights reserved.</small>
            </div>
        </footer>
    );
}

export default Footer;
