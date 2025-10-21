import React from "react";
import './contact.css';
import {MdOutlineEmail} from 'react-icons/md'
import {RiMessengerLine} from 'react-icons/ri'
import {BsWhatsapp} from 'react-icons/bs'
function Contact() {
    return (
        <section id="#contact">
            <h5>Get in Touch</h5>
            <h2>Contact me</h2>
            <div className="container contact_container">
               <div className="contact_options">
                   <article className="contact_option">
                       <MdOutlineEmail  className="contact_options_icon"/>
                       <h4>Email</h4>
                       <h5>dummyegator@gmail.com</h5>
                       <a href="mailto:dummyegator@gmail.com">Send a message</a>
                   </article>
                   <article className="contact_option">
                       <RiMessengerLine  className="contact_options_icon"/>
                       <h4>Messenger</h4>
                       <h5>egatortoterials</h5>
                       <a href="mailto:dummyegator@gmail.com">Send a message</a>
                   </article>
                   <article className="contact_option">
                       <BsWhatsapp  className="contact_options_icon"/>
                       <h4>Whatsapp</h4>
                       <h5>+2113331333</h5>
                       <a href="mailto:dummyegator@gmail.com">Send a message</a>
                   </article>
               </div>
                <form action="">
                    <input type="text" name="name" placeholder="Your Full Name" required/>
                    <input type="email" name="email" placeholder="Your Email" required/>
                    <textarea name="message" placeholder="Your Message" required/>
                    <button type="submit" className="btn btn-primary">Send message</button>
                </form>

            </div>
        </section>
    );
}

export default Contact;
