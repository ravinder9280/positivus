import Image from 'next/image'
import React from 'react'
import { NavItems } from './Navbar'
import Link from 'next/link'
import { Button } from './ui/button'
import { Input } from './ui/input'

const Footer = () => {
  return (
    <footer className='container mx-auto mt-40 md:px-6  lg:px-24'>

      <div className=' p-4 py-10 md:px-[60px] md:pt-[55px] md:pb-[50px] bg-dark md:rounded-t-[45px]'>
        <div>
          {/* nav */}
          <div className='flex flex-col md:flex-row gap-10 md:gap-0 items-center justify-between'>
          <div className='flex items-center cursor-pointer gap-[10px]'>
          <Image height={30} width={30} src={"/Logo-white.svg"} alt='Logo' className=''/>
          <h2 className='text-3xl text-white font-bold'>
            Positivus
          </h2>

        </div>
        <div className='flex flex-col md:flex-row  gap-10 items-center'>
          {
            NavItems.map((item,idx)=>(
              <Link key={idx} className='text-white text-[18px] underline' href={item.href}>
              {item.label}
              </Link>
            ))
          }
          
        </div>
        <div className='flex items-center gap-5'>
          <div>
            <Image height={30} width={30} alt='icon' src={'linkedin-white.svg'}/>
          </div>
          <div>
            <Image height={30} width={30} alt='icon' src={'facebook.svg'}/>
          </div>
          <div>
            <Image height={30} width={30} alt='icon' src={'twitter.svg'}/>
          </div>
         

          
        </div>

          </div>

        {/* contact us */}
          <div className='mt-16  grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-36'>

            <div className=' col-span-2 md:col-span-1 '>
              <div className='rounded-[7px] bg-primary w-fit px-[7px]'>
                <h4 className='text-xl font-medium'>
                  Contact us:
                </h4>

              </div>
              <div className='mt-[27px] space-y-5'>
                <p className='text-[18px] text-white'>
                Email: info@positivus.com
                </p>
                <p className='text-[18px] text-white'>
                Phone: 555-567-8901
                                </p>
                <p className='text-[18px] text-white'>
                Address: 1234 Main St
                {/* <br /> */}
                Moonstone City, Stardust State 12345
                                </p>

              </div>

            </div>

            <div className='px-10 py-[58px] col-span-2 grid md:grid-cols-2 bg-[#292A32] place-content-center rounded-[14px] w-full  gap-5'>
             <Input className='bg-transparent border-white border rounded-[14px] h-[68px] text-white placeholder:text-white' placeholder='Email'/>
              <Button variant={'secondary'} className='text-[20px] font-normal text-black'>
              Subscribe to news
              </Button>

            </div>

          </div>

        </div>
        <div className=' border-t mt-[50px] flex gap-10 border-white pt-[50px]'>
          <p className='text-[18px] text-white'>
          © 2023 Positivus. All Rights Reserved.
          </p>
          <Link href={'/'} className='text-[18px] underline text-white'>
          Privacy Policy          </Link>

        </div>

      </div>
        
    </footer>
  )
}

export default Footer