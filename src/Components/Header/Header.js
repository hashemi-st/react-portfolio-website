import React from "react";
import './header.css';
import CTA from "./CTA";
import ME from '../../assets/me.png';
import Header_Social from "./Header_Social";

function Header() {
    return (
        <header>
            <div className="container header_container">
                <h5>hello I'm</h5>
                <h1>Hajia Bintu</h1>
                <h5 className="text-light">Fullstack Developer</h5>
                <CTA/>
                <Header_Social/>
                <div className="me">
                    <img src={ME}/>
                </div>
                <a href="#contact" className="scroll_down">scroll down</a>
            </div>
        </header>
    );
}

export default Header;
