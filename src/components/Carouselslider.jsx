import React from 'react'
import { Carousel } from 'react-bootstrap'
import { carouselimage } from '../data/carouselimage'

const Carouselslider = () => {
  return (
    <div className="slider-section">
      <Carousel className='slider' interval={2500}>
        {carouselimage.map(slide => (
          <Carousel.Item key={slide.id}>
            <img
              src={slide.src}
              alt={slide.alt}
              style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '16px' }}
            />
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
}

export default Carouselslider
