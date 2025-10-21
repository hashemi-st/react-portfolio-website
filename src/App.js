import React from "react";
import Header from "./Components/Header/Header";
import About from "./Components/About/About";
import Experience from "./Components/Experience/Experience";
import Contact from "./Components/Contact/Contact";
import Nav from "./Components/Nav/Nav";
import Testimonials from "./Components/Testimonials/Testimonials";
import Portfolio from "./Components/Portfolio/Portfolio";
import Footer from "./Components/Footer/Footer";
import Services from "./Components/Services/Services";

function App() {
    return (
        <div className="App">
            <Header/>
            <Nav/>
            <About />
            <Experience />
            <Services />
            <Portfolio />
            <Testimonials />
            <Contact/>
            <Footer/>
        </div>
    );
}

export default App;
