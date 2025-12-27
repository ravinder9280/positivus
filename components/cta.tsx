import React from 'react'
import { Button } from './ui/button'
import Image from 'next/image'
const CTA = () => {
  return (
    <section className='container mx-auto px-2 sm:px-4 md:px-6 mt-[100px]  lg:px-24 '>

        <div className='grid grid-cols-1 md:grid-cols-2 rounded-[45px]  p-8 md:p-[60px] bg-[#F3F3F3]'>
        <div className=" space-y-6  max-w-[500px] ">
            <h2 className='text-3xl font-medium'>
            Let’s make things happen                     </h2>

              <p className='text-[18px]'>
              Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.              </p>
              <div className=''>

              <Button className='w-full md:w-auto'>
              Get your free proposal
                            </Button>
              </div>

          </div>
          <div className='md:flex items-center hidden justify-center'>
            <Image src={"ball.svg"} width={300}  alt='Ball' height={300}/>
          </div>

        </div>

    </section>
  )
}

export default CTA