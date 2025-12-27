import React from 'react'
import { RadioGroup, RadioGroupItem } from './ui/radio-group'
import { Label } from './ui/label'
import { Button } from './ui/button'
import Image from 'next/image'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'

const Contact = () => {
  return (
    <section className='container mx-auto mt-40 px-2 sm:px-4 md:px-6  lg:px-24'>
      <div className='flex gap-10 flex-col md:flex-row text-center md:text-start items-center'>

        <div className='bg-primary w-fit rounded-md font-medium px-2' >

          <h3 className=' text-[40px] '>
            Contact Us
          </h3>
        </div>
        <div className='max-w-xl'>

          <p className='text-black text-base md:text-lg' >
            Connect with Us: Let&apos;s Discuss Your Digital Marketing Needs                   </p>
        </div>
      </div>
      <div className='bg-[#F3F3F3] flex justify-between gap-20 rounded-3xl md:rounded-[45px] mt-20 py-4 md:py-14 px-4 md:pr-0 md:pl-[100px]'>
        <div className=' space-y-5 md:space-y-10 w-full max-w-2xl '>

          <div>


            <RadioGroup className='flex items-center gap-9' defaultValue="comfortable">
              <div className="flex items-center gap-[14px]">
                <RadioGroupItem value="default" id="r1" />
                <Label className='text-[18px] text-black font-normal' htmlFor="r1">Say Hi</Label>
              </div>
              <div className="flex items-center gap-[14px]">
                <RadioGroupItem value="comfortable" id="r2" />
                <Label className='text-[18px] text-black font-normal' htmlFor="r2">Get a Quote</Label>
              </div>

            </RadioGroup>
          </div>

          <div className='space-y-6'>

            <div className=''>
              <Label htmlFor='name'>
                Name

              </Label>
              <Input className='mt-2' id='name' placeholder='Name' />

            </div>
            <div className=''>
              <Label htmlFor='email'>
                Email*

              </Label>
              <Input className='mt-2' id='email' placeholder='Email' />

            </div>
            <div>
              <Label htmlFor='msg'>
                Message*

              </Label>
              <Textarea className='mt-2' placeholder='Message' />
            </div>

          </div>

          <div>
            <Button className='w-full font-normal text-xl'>
              Send Message
            </Button>
          </div>
        </div>

        <div className='hidden lg:block '>
          <Image height={500} width={500} className='w-auto h-[600px]' alt='flower' src={'flowers.svg'} />

        </div>




      </div>

    </section>
  )
}

export default Contact