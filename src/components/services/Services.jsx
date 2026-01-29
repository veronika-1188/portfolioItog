import React from 'react'
import './services.css'
import { MdOutlineDone } from "react-icons/md";

const Services = () => {
  return (
    <section id='services'>
        <h5>What I Offer</h5>
        <h2>Services</h2>

        <div className="services__cards">
                    <article className='services__card'>
                        <h3 className='services__card-title'>UI/UX Design</h3>
                        <div className="services__card-content">
                          <div className="services__card-content-item">
                            <MdOutlineDone className='services-icon'/>
                            <p>Mobile App Design</p>
                          </div>
                          <div className="services__card-content-item">
                            <MdOutlineDone className='services-icon'/>
                            <p>Brand & Visual Design</p>
                          </div>
                          <div className="services__card-content-item">
                            <MdOutlineDone className='services-icon'/>
                            <p>Logo Design</p>
                          </div>
                          <div className="services__card-content-item">
                            <MdOutlineDone className='services-icon'/>
                            <p>Interaction Design</p>
                          </div>
                        </div>
                    </article>

                    <article className='services__card'>
                        <h3 className='services__card-title'>Web Development</h3>
                        <div className="services__card-content">
                          <div className="services__card-content-item">
                            <MdOutlineDone className='services-icon'/>
                            <p>eCommerce Web Development</p>
                          </div>
                          <div className="services__card-content-item">
                            <MdOutlineDone className='services-icon'/>
                            <p>Custom Website Development</p>
                          </div>
                          <div className="services__card-content-item">
                            <MdOutlineDone className='services-icon'/>
                            <p>Web App Development</p>
                          </div>
                          <div className="services__card-content-item">
                            <MdOutlineDone className='services-icon'/>
                            <p>MVP Development</p>
                          </div>
                          <div className="services__card-content-item">
                            <MdOutlineDone className='services-icon'/>
                            <p>PWA Development</p>
                          </div>
                        </div>
                    </article>


                     <article className='services__card'>
                        <h3 className='services__card-title'>Content Creation</h3>
                        <div className="services__card-content">
                          <div className="services__card-content-item">
                            <MdOutlineDone className='services-icon'/>
                            <p>Image rendering</p>
                          </div>
                          <div className="services__card-content-item">
                            <MdOutlineDone className='services-icon'/>
                            <p>Copyright and rewrite</p>
                          </div>
                          <div className="services__card-content-item">
                            <MdOutlineDone className='services-icon'/>
                            <p>Creation of infographics</p>
                          </div>
                          <div className="services__card-content-item">
                            <MdOutlineDone className='services-icon'/>
                            <p>Animation creation</p>
                          </div>

                        </div>
                    </article>
        
                    
                </div>
    </section>
  )
}

export default Services