
import React from 'react'
import { Card, CardContent } from "@/components/ui/card"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import TestimonialsCarousel from './TestimonialCarousel';
const testimonials = [
    {
      text: "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.",
      name: "John Smith",
      role: "Marketing Director at XYZ Corp"
    },
    {
      text: "Working with this team has transformed our digital presence. Their strategic approach and attention to detail have delivered results beyond our expectations. The level of professionalism and expertise is unmatched.",
      name: "Sarah Johnson",
      role: "CEO at Tech Innovations"
    },
    {
      text: "The results speak for themselves. Our engagement has doubled, and our brand visibility has never been stronger. This team doesn't just meet expectations - they exceed them consistently.",
      name: "Michael Chen",
      role: "Founder at Digital Solutions"
    },
    {
      text: "Outstanding service from start to finish. Their creative solutions and data-driven strategies have helped us reach audiences we never thought possible. Highly recommended!",
      name: "Emily Rodriguez",
      role: "VP of Marketing at Global Brands"
    },
    {
      text: "A game-changer for our business. The team's innovative approach and commitment to excellence have delivered measurable results. We couldn't be happier with the partnership.",
      name: "David Park",
      role: "Director at Enterprise Corp"
    }
  ];

const Testimonials = () => {
  return (
    <section className='container mx-auto mt-40 px-2 sm:px-4 md:px-6  lg:px-24 '>

<div className='flex gap-10 flex-col md:flex-row text-center md:text-start items-center'>

<div className='bg-primary w-fit rounded-md font-medium px-2' >

<h3 className=' text-[40px] '>
Testimonials
</h3>
</div>
<div className='max-w-xl'>

<p className='text-black text-base md:text-lg' >
Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services
</p>
</div>
</div>

<div className='mt-20 '>




<TestimonialsCarousel/>  


</div>

        
    </section>
  )
}

export default Testimonials