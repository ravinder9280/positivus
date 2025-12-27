import Image from 'next/image'
import React from 'react'


const ServicesData =[
    {
        head1:'Search engine',
        head2:'optimization',
        image:'ill1.svg',
        bg:'#F3F3F3'

    },
    {
        head1:'Pay-per-click',
        head2:'advertising',
        image:'ill2.svg',
        bg:'#B9FF66'

    },
    {
        head1:'Social Media',
        head2:'Marketing',
        image:'ill3.svg',
        bg:'#191A23'

    },
    {
        head1:'Email',
        head2:'Marketing',
        image:'ill4.svg',
        bg:'#F3F3F3'


    },
    {
        head1:'Content',
        head2:'Creation',
        image:'ill5.svg',
        bg:'#B9FF66'

    },
    {
        head1:'Analytics and ',
        head2:'Tracking',
        image:'ill6.svg',
        bg:'#191A23'


    },
]
const Services = () => {
  return (
    <section className='mt-40'>
            <div className='container mx-auto px-2 sm:px-4 md:px-6  lg:px-24' >

                
                <div className='flex gap-10 flex-col md:flex-row text-center md:text-start items-center'>

                    <div className='bg-primary w-fit rounded-md font-medium px-2' >

                <h3 className='text-[40px] '>
                Services
                </h3>
                    </div>
                    <div className='max-w-xl'>

                    <p className='text-black text-lg' >
                    At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:
                    </p>
                    </div>
                </div>
                <div className='grid mt-20 grid-cols-1 gap-10 lg:grid-cols-2'>


                    <div className=' grid grid-cols-2 bg-[#F3F3F3] gap-16 border-dark border shadow-md shadow-[#191A23] rounded-[45px] p-[50px]'>

                        <div className='flex flex-col gap-24'>
                            <div>


                    <div className='bg-primary w-fit rounded-md font-medium px-2' >

                    <h3 className='text-[30px] '>
                    Search engine                </h3>
                       </div>
                    <div className='bg-primary w-fit rounded-md font-medium px-2' >

                    <h3 className='text-[30px] '>
                    Optimization
                </h3>
                       </div>
                            </div>

                       <div className='flex items-center gap-[15px]'>
                        <Image height={40} width={40} alt='link' src={"arrow.svg"}/>
                        <p className='text-xl text-black'>Learn more</p>

                       </div>
                        </div>
                        <div className='flex items-center justify-center' >

                        <Image height={168} width={210} alt='card'  src={'ill1.svg'}/>
                        </div>

                    </div>
                    <div className=' grid grid-cols-2 bg-primary gap-16 border-dark border shadow-md shadow-[#191A23] rounded-[45px] p-[50px]'>

                        <div className='flex flex-col gap-24'>
                            <div>


                    <div className='bg-white w-fit rounded-md font-medium px-2' >

                    <h3 className='text-[30px] '>
                    Pay-per-click              </h3>
                       </div>
                    <div className='bg-white w-fit rounded-md font-medium px-2' >

                    <h3 className='text-[30px] '>
                    advertising                </h3>
                       </div>
                            </div>

                       <div className='flex items-center gap-[15px]'>
                        <Image height={40} width={40} alt='link' src={"arrow.svg"}/>
                        <p className='text-xl text-black'>Learn more</p>

                       </div>
                        </div>
                        <div className='flex items-center justify-center' >

                        <Image height={168} width={210} alt='card'  src={'ill2.svg'}/>
                        </div>

                    </div>
                    <div className=' grid grid-cols-2 bg-dark gap-16 border-dark border shadow-md shadow-[#191A23] rounded-[45px] p-[50px]'>

                        <div className='flex flex-col gap-24'>
                            <div>


                    <div className='bg-white w-fit rounded-md font-medium px-2' >

                    <h3 className='text-[30px] '>
                    Social Media              </h3>
                       </div>
                    <div className='bg-white w-fit rounded-md font-medium px-2' >

                    <h3 className='text-[30px] '>
                    Marketing                </h3>
                       </div>
                            </div>

                       <div className='flex items-center gap-[15px]'>
                        <Image height={40} width={40} alt='link' src={"arrow.svg"}/>
                        <p className='text-xl text-white'>Learn more</p>

                       </div>
                        </div>
                        <div className='flex items-center justify-center' >

                        <Image height={168} width={210} alt='card'  src={'ill3.svg'}/>
                        </div>

                    </div>
                    <div className=' grid grid-cols-2 bg-[#F3F3F3] gap-16 border-dark border shadow-md shadow-[#191A23] rounded-[45px] p-[50px]'>

                        <div className='flex flex-col gap-24'>
                            <div>


                    <div className='bg-primary w-fit rounded-md font-medium px-2' >

                    <h3 className='text-[30px] '>
                    Email                                   </h3>
                       </div>
                    <div className='bg-primary w-fit rounded-md font-medium px-2' >

                    <h3 className='text-[30px] '>
                    Marketing                </h3>
                       </div>
                            </div>

                       <div className='flex items-center gap-[15px]'>
                        <Image height={40} width={40} alt='link' src={"arrow.svg"}/>
                        <p className='text-xl text-black'>Learn more</p>

                       </div>
                        </div>
                        <div className='flex items-center justify-center' >

                        <Image height={168} width={210} alt='card'  src={'ill4.svg'}/>
                        </div>

                    </div>
                    <div className=' grid grid-cols-2 bg-primary gap-16 border-dark border shadow-md shadow-[#191A23] rounded-[45px] p-[50px]'>

                        <div className='flex flex-col gap-24'>
                            <div>


                    <div className='bg-white w-fit rounded-md font-medium px-2' >

                    <h3 className='text-[30px] '>
                    Content                                    </h3>
                       </div>
                    <div className='bg-white w-fit rounded-md font-medium px-2' >

                    <h3 className='text-[30px] '>
                    Creation                </h3>
                       </div>
                            </div>

                       <div className='flex items-center gap-[15px]'>
                        <Image height={40} width={40} alt='link' src={"arrow.svg"}/>
                        <p className='text-xl text-black'>Learn more</p>

                       </div>
                        </div>
                        <div className='flex items-center justify-center' >

                        <Image height={168} width={210} alt='card'  src={'ill5.svg'}/>
                        </div>

                    </div>
                    <div className=' grid grid-cols-2 bg-black gap-16 border-dark border shadow-md shadow-[#191A23] rounded-[45px] p-[50px]'>

                        <div className='flex flex-col gap-24'>
                            <div>


                    <div className='bg-primary w-fit rounded-md font-medium px-2' >

                    <h3 className='text-[30px] '>
                    Search engine                </h3>
                       </div>
                    <div className='bg-primary w-fit rounded-md font-medium px-2' >

                    <h3 className='text-[30px] '>
                    Optimization
                </h3>
                       </div>
                            </div>

                       <div className='flex items-center gap-[15px]'>
                        <Image height={40} width={40} alt='link' src={"arrow.svg"}/>
                        <p className='text-xl text-white'>Learn more</p>

                       </div>
                        </div>
                        <div className='flex items-center justify-center' >

                        <Image height={168} width={210} alt='card'  src={'ill6.svg'}/>
                        </div>

                    </div>

                </div>

            </div>

    </section>
  )
}

export default Services