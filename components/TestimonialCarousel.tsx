'use client'
import React from 'react'
import { Carousel, CarouselItem, CarouselContent, CarouselPrevious, CarouselNext, type CarouselApi } from './ui/carousel'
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

const TestimonialCarousel = () => {
  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState(0)

  React.useEffect(() => {
    if (!api) {
      return
    }

    setCurrent(api.selectedScrollSnap())

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap())
    })
  }, [api])
  
  return (

<Carousel
setApi={setApi}
opts={{
  align: "start",
}}
className="w-full bg-dark rounded-[45px]  pt-[84px] pb-[64px]  "
>
<CarouselContent className='space-x-12  px-4'>
  {testimonials.map((item, index) => (
    <CarouselItem key={index} className="max-w-[500px]  ">

      <div className="space-y-4">

        <div className='p-12 text-white border md:h-[250px] border-primary rounded-[45px] '>

        {item.text}
        </div>
        <div className='ml-20 text-white'>
            <h4 className='text-xl text-primary font-medium'>{item.name}</h4>
            <p className='text-xl'>{item.role}</p>
        </div>

      </div>
    </CarouselItem>
  ))}
 

</CarouselContent>
<div className=' mt-[120px] mx-auto flex items-center justify-between max-w-xl '>
  <CarouselPrevious className='bg-transparent text-white'/>
  <div className='flex items-center gap-2'>
    {testimonials.map((_, index) => (
      <button
        key={index}
        onClick={() => api?.scrollTo(index)}
        className={`w-2 h-2 transition-colors ${
          current === index ? 'bg-primary' : 'bg-white'
        }`}
        aria-label={`Go to slide ${index + 1}`}
      />
    ))}
  </div>
  <CarouselNext className='bg-transparent text-white'/>
  

  


</div>

</Carousel>
  )
}

export default TestimonialCarousel