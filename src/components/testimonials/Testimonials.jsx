import React from 'react'
import {Autoplay, Pagination} from 'swiper/modules'; 

import { Swiper, SwiperSlide } from 'swiper/react'; 

import 'swiper/css';
import 'swiper/css/navigation'; 
import 'swiper/css/pagination'; 
import 'swiper/css/scrollbar';

import './testimonials.css'

import A1 from '../../assets/avatar1.jpg'
import A2 from '../../assets/avatar2.jpg'
import A3 from '../../assets/avatar3.jpg'
import A4 from '../../assets/avatar4.jpg'

const dataTestimonials = [
  {
    id: 1,
    image: A1,
    name: 'Tina Shiw',
    rewiew: 'Imaginary Cloud delivered the project on time and to the client expectations. The service provider ensured excellent project management and communication via email and virtual meetings. Their skill set, proactivity, and accommodating approach were key elements of their work.',
  },
  {
    id: 2,
    image: A2,
    name: 'Roberto Walle',
    rewiew: 'Thanks to help, the new dashboard was completed on time. As a result, the client noticed an increase in terms of session time. The team seamlessly adapted to the clients workflow, allowing for a smooth and collaborative experience. They were also accessible, skilled, and reliable.',
  },
  {
    id: 3,
    image: A3,
    name: 'Elon Musk',
    rewiew: 'The web app is currently under the final testing stages, but has already received positive feedback from the client. The team tracks and reports their progress via Google Sheets in real time. Overall, the team consists of highly-qualified experts that deliver quality results.',
  },
  {
    id: 4,
    image: A4,
    name: 'Brida Plumer',
    rewiew: 'Development and coding work is efficient and reliable. Using Slack and Jira as their main tools, Imaginary Cloud leads a communicative and proactive process. The client also highly praises their ability to commit to their promises and deliver upon them.',
  }
]

const Testimonials = () => {
  return (
    <section id='testimonials'>
        <h5>Rewiew from client</h5>
        <h2>Testimonials</h2>
        <Swiper className="container testimonials__container"
        modules={[Pagination, Autoplay]}
        spaceBetween={40}
        slidesPerView={1}
        pagination={{clickable: true}}
        autoplay={{delay: 1500, disableOnInteraction: false}}
        >
        

          {dataTestimonials.map((client, key) => {
            return (
            <SwiperSlide className='client' id={key}>
            <div className="client__avatar">
              <img src={client.image} alt="" />
            </div>
            <h5 className="client__name">{client.name}</h5>
            <div className="client__rewiew">
              <p className='client__rewiew-text'>{client.rewiew}</p>
            </div>
          </SwiperSlide>)
          })}
          
           
        </Swiper>
    </section>
  )
}

export default Testimonials