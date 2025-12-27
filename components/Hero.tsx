import React from 'react'
import { Button } from './ui/button'
import Image from 'next/image'

const Hero = () => {
    const c = Array.from({ length: 6 }, (_, index) => index + 1)
  return (
    <section className='container mx-auto'>
        <div className=' md:pt-[50px] px-2 sm:px-4 md:px-6  lg:px-24 '>

        <div className="grid gap-8 lg:grid-cols-2 md:items-center py-10 md:py-[70px] md:gap-10">
          <div className="order-1 gap-12 justify-between flex flex-col  max-w-xl md:order-1">
            <h2 className='text-6xl leading-[70px] font-medium'>
            Navigating the digital landscape for success   
                     </h2>

              <p className='text-[20px]'>
              Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.
              </p>
              <div className=''>

              <Button className='w-full md:w-auto'>
                Book a consultation
              </Button>
              </div>

          </div>

          <div className="order-2 md:order-2">
            <Image 
              className='w-full h-auto' 
              alt='illus.svg'
              width={601} 
              height={515} 
              src={'illus.svg'}
            />
          </div>


        </div>

        <div className='grid grid-cols-3 md:grid-cols-6 gap-12 '>
            {
                c.map((item,i)=>(
                    <div className='flex items-center justify-center' key={i}>
                        <Image alt='company' height={48} width={125}  src={`cl${item}.svg`}/>

                    </div>
                ))
            }

        </div>
            </div>

    </section>
  )
}

export default Hero