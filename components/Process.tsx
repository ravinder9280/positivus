import React from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion'
const processData = [
  {
    title: "Consultation",
    description:
      "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements."
  },
  {
    title: "Research and Strategy Development",
    description:
      "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements."
  },
  {
    title: "Implementation",
    description:
      "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements."
  },
  {
    title: "Monitoring and Optimization",
    description:
      "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements."
  },
  {
    title: "Reporting and Communication",
    description:
      "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements."
  },
  {
    title: "Continual Improvement",
    description:
      "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements."
  }
];

const Process = () => {
  return (

    <section className='container mx-auto mt-40 px-2 sm:px-4 md:px-6  lg:px-24 '>

      <div className='flex gap-10 flex-col md:flex-row text-center md:text-start items-center'>

        <div className='bg-primary w-fit rounded-md font-medium px-2' >

          <h3 className=' text-[40px] '>
            Our Working Process </h3>
        </div>
        <div className='max-w-xl'>

          <p className='text-black text-base md:text-lg' >
            Step-by-Step Guide to Achieving Your Business Goals</p>
        </div>
      </div>
      <Accordion className='mt-20 space-y-[30px] w-full'
        type="single"
        collapsible
      >
        {

          processData.map((item, idx) => (
            <AccordionItem key={idx} className='p-6 md:px-[60px] md:py-[41px] bg-[#F3F3F3] data-[state=open]:bg-primary rounded-[45px] shadow-lg shadow-dark ' value={`item-${idx + 1}`}>
              <AccordionTrigger>

                <div className='flex items-center gap-6'>
                  <h4 className='text-2xl md:text-6xl font-medium'>
                    0{idx + 1}

                  </h4>
                  <p className='text-xl w-full md:text-3xl font-medium'>
                    {item.title}
                  </p>
                </div>
              </AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4  text-balance">
                <div className='pt-[30px] border-t border-black'>

                  <p className='text-[18px] text-black w-full'>
                    {item.description}
                  </p>
                </div>

              </AccordionContent>
            </AccordionItem>




          ))
        }


      </Accordion>
    </section>
  )
}

export default Process