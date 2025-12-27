import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const CaseStudies = () => {
  return (
    <section className='container mx-auto mt-40 px-2 sm:px-4 md:px-6  lg:px-24'>
        <div className='flex gap-10 flex-col md:flex-row text-center md:text-start items-center'>

<div className='bg-primary w-fit rounded-md font-medium px-2' >

<h3 className=' text-[40px] '>
Case Studies</h3>
</div>
<div className='max-w-xl'>

<p className='text-black text-base md:text-lg' >
Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies</p>
</div>
</div>

<div className='bg-dark py-[70px] flex overflow-auto  mt-20 px-[60px] rounded-[45px]'>
    <div className='space-y-5 min-w-[286px] pr-16'>
        <p className='text-white'>
        For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.

        </p>
        <Link className='text-primary flex gap-4 items-center  text-[20px] ' href={'/'}>
            Learn More
            <ArrowUpRight className='text-[10px]'/>
        
         </Link>
    </div>
    <div className='space-y-5 min-w-[350px] border-l px-16 '>
        <p className='text-white'>
        For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.

        </p>
        <Link className='text-primary flex gap-4 items-center  text-[20px] ' href={'/'}>
            Learn More
            <ArrowUpRight className='text-[10px]'/>
        
         </Link>
    </div>
    <div className='space-y-5 min-w-[286px] pl-16 border-l'>
        <p className='text-white'>
        For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.

        </p>
        <Link className='text-primary flex gap-4 items-center  text-[20px] ' href={'/'}>
            Learn More
            <ArrowUpRight className='text-[10px]'/>
        
         </Link>
    </div>

</div>
    </section>
  )
}

export default CaseStudies