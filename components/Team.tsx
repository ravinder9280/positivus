import React from 'react'
import { Button } from './ui/button'
import Image from 'next/image'

const TeamData = [
    {
        "id": "john-smith",
        "name": "John Smith",
        "role": "CEO and Founder",
        "experience": "10+ years",
        "description": "10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy.",
        "image": "/team/john-smith.jpg",
        "linkedin": true
    },
    {
        "id": "jane-doe",
        "name": "Jane Doe",
        "role": "Director of Operations",
        "experience": "7+ years",
        "description": "7+ years of experience in project management and team leadership. Strong organizational and communication skills.",
        "image": "/team/jane-doe.jpg",
        "linkedin": true
    },
    {
        "id": "michael-brown",
        "name": "Michael Brown",
        "role": "Senior SEO Specialist",
        "experience": "5+ years",
        "description": "5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization.",
        "image": "/team/michael-brown.jpg",
        "linkedin": true
    },
    {
        "id": "emily-johnson",
        "name": "Emily Johnson",
        "role": "PPC Manager",
        "experience": "3+ years",
        "description": "3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis.",
        "image": "/team/emily-johnson.jpg",
        "linkedin": true
    },
    {
        "id": "brian-williams",
        "name": "Brian Williams",
        "role": "Social Media Specialist",
        "experience": "4+ years",
        "description": "4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement.",
        "image": "/team/brian-williams.jpg",
        "linkedin": true
    },
    {
        "id": "sarah-kim",
        "name": "Sarah Kim",
        "role": "Content Creator",
        "experience": "2+ years",
        "description": "2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries.",
        "image": "/team/sarah-kim.jpg",
        "linkedin": true
    }
]


const Team = () => {
    return (
        <section className='container mx-auto mt-40 px-2 sm:px-4 md:px-6  lg:px-24'>

            <div className='flex gap-10 flex-col md:flex-row text-center md:text-start items-center'>

                <div className='bg-primary w-fit rounded-md font-medium px-2' >

                    <h3 className=' text-[40px] '>
                        Team</h3>
                </div>
                <div className='max-w-xl'>

                    <p className='text-black text-base md:text-lg' >
                        Meet the skilled and experienced team behind our successful digital marketing strategies                        </p>
                </div>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-20 gap-10'>

                {
                    TeamData.map((item, idx) => (
                        <div key={idx} className='px-9 py-10 border bg-white border-dark shadow-md shadow-dark rounded-[45px]'>

                            <div className='flex relative border-b border-black  items-end pb-7 '>

                                <div className={`inline-block `}>
                                    <svg
                                        viewBox="0 0 120 105"
                                        className="h-24 w-24"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <defs>
                                            <path
                                                id="clover"
                                                d="
                      M60 18
                      C60 5 71 0 80 0
                      C94 0 104 10 104 24
                      C104 33 99 41 91 44
                      C99 47 104 55 104 66
                      C104 82 92 94 76 94
                      C67 94 60 89 57 82
                      C54 90 46 96 36 96
                      C18 96 4 82 4 64
                      C4 54 9 46 17 42
                      C9 39 4 31 4 22
                      C4 8 15 0 30 0
                      C41 0 51 6 54 18
                      C55 20 58 20 60 18
                      Z
                    "
                                            />
                                            <clipPath id="clip">
                                                <use href="#clover"
                                                    fill="#B9FF66" />
                                            </clipPath>
                                        </defs>

                                        {/* shadow/outline behind */}
                                        <g transform="translate(8,7)">
                                            <use href="#clover" fill="#0b0b0b" />
                                        </g>

                                        {/* main blob */}
                                        <use href="#clover" fill="#B9FF53" />

                                        {/* clipped image */}
                                        <g clipPath="url(#clip)">
                                            <image
                                                href={'/person1.svg'}
                                                x="0"
                                                y="0"
                                                width="120"
                                                height="105"
                                                preserveAspectRatio="xMidYMid slice"
                                                className="opacity-90 saturate-0"
                                            />
                                            <use
                                                href="#clover"
                                                fill="#B9FF66"
                                                opacity="100"
                                                style={{ mixBlendMode: "multiply" }}
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div className='ml-5 pb-1'>
                                    <h3 className='text-xl font-medium'>

                                        {item.name}
                                    </h3>
                                    <p className='text-[18px] text-black'>
                                        {item.role}
                                    </p>
                                </div>
                                <div className='absolute top-0 right-0  '>
                                <Image src={'linkedin.svg'} height={34} width={34} alt='linkedin'/>
                                </div>
                            </div>
                            <div className='pt-7'>
                                <p className='text-[18px] text-black]'>
                                    {item.description}
                                </p>
                            </div>
                        </div>

                    ))
                }






            </div>

            <div className='mt-10 flex items-center justify-end'>
                <Button className='w-full md:w-auto '>
                    See all Team
                </Button>

            </div>

        </section>
    )
}

export default Team