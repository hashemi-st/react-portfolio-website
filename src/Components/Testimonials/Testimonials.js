import React from "react";
import './testimonials.css';
import AVTR1 from "../../assets/avatar1.jpg"
import AVTR2 from "../../assets/avatar2.jpg"
import AVTR3 from "../../assets/avatar3.jpg"
import AVTR4 from "../../assets/avatar4.jpg"

// import Swiper core and required modules
import { Pagination } from 'swiper';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

function Testimonials() {
    return (
        <section id="testimonials">
            <h5>Rewiew from clients</h5>
            <h2>Testimonials</h2>
            <Swiper className="container testimonials_container"
                modules={[Pagination]}
                spaceBetween={40}
                slidesPerView={1}
                pagination={{ clickable: true }}

            >
                <SwiperSlide className="testimonial">
                    <div className="client_avatar">
                        <img src={AVTR1} />
                    </div>
                    <h5>Ernest Achiever</h5>
                    <small className="client_review">
                        But in certain circumstances and owing to the claims of duty or the obligations of business it will frequently occur that pleasures have to be repudiated and annoyances accepted. The wise man therefore always holds in these matters to this principle of selection: he rejects pleasures to secure other greater pleasures, or else he endures pains to avoid worse pains.
                    </small>
                </SwiperSlide>
                <SwiperSlide className="testimonial">
                    <div className="client_avatar">
                        <img src={AVTR2} />
                    </div>
                    <h5>Ernest Achiever</h5>
                    <small className="client_review">
                        But in certain circumstances and owing to the claims of duty or the obligations of business it will frequently occur that pleasures have to be repudiated and annoyances accepted. The wise man therefore always holds in these matters to this principle of selection: he rejects pleasures to secure other greater pleasures, or else he endures pains to avoid worse pains.
                    </small>
                </SwiperSlide>
                <SwiperSlide className="testimonial">
                    <div className="client_avatar">
                        <img src={AVTR3} />
                    </div>
                    <h5>Ernest Achiever</h5>
                    <small className="client_review">
                        But in certain circumstances and owing to the claims of duty or the obligations of business it will frequently occur that pleasures have to be repudiated and annoyances accepted. The wise man therefore always holds in these matters to this principle of selection: he rejects pleasures to secure other greater pleasures, or else he endures pains to avoid worse pains.
                    </small>
                </SwiperSlide>
                <SwiperSlide className="testimonial">
                    <div className="client_avatar">
                        <img src={AVTR4} />
                    </div>
                    <h5>Ernest Achiever</h5>
                    <small className="client_review">
                        But in certain circumstances and owing to the claims of duty or the obligations of business it will frequently occur that pleasures have to be repudiated and annoyances accepted. The wise man therefore.
                    </small>
                </SwiperSlide>
            </Swiper>
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
        </section>
    );
}

export default Testimonials;
