import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { Button } from './ui/button'
import { Menu } from 'lucide-react'
export const NavItems=[
  {
    label:"About us",
    href:'/about'
  },
  {
    label:"Services",
    href:'/services'
  },
  {
    label:"Use Cases",
    href:'/usecase'
  },
  {
    label:"Pricing",
    href:'/pricing'
  },
  {
    label:"Blog",
    href:'/blog'
  }
]
const Navbar = () => {
  return (

    <header className='sticky top-0 z-10 py-2 w-full'>


      <div className=' container mx-auto  px-2 sm:px-4 md:px-6  lg:px-24 flex items-center h-[68px] justify-between'>
        <div className='flex items-center cursor-pointer gap-[10px]'>
          <Image height={36} width={36} src={"/Logo.svg"} alt='Logo' className=''/>
          <h2 className='text-3xl font-bold'>
            Positivus
          </h2>

        </div>
          <div className='lg:flex hidden items-center gap-10'>

        <nav className='flex items-center gap-10'>
          {
            NavItems.map((item,idx)=>{
              
              return (
                <Link className='whitespace-nowrap text-black hover:text-muted-foreground text-xl' key={idx} href={item.href}>
                  {item.label}
                
                </Link>
              )
            })
          }


        </nav>
        <Button variant={'outline'} className='' >
          Request a quote
        </Button >
          </div>
          <div className='block lg:hidden'>

            <Menu size={24}/>
          </div>
            </div>
        
          </header>
  )
}

export default Navbar