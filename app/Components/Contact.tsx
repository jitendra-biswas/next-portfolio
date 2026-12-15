"use client"

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import Link from 'next/link'
import React, { useRef } from 'react'
import { CiMail } from 'react-icons/ci'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { PiReadCvLogo } from 'react-icons/pi'
import { motion } from 'motion/react'

const page = () => {

    const contactDetail = [
        {
            icon:<CiMail className='text-5xl dark:bg-zinc-900 p-1 rounded' />,
            icon_name:"Gmail",
            contact_name:"jitendrabiswas12344@gmail.com",
            link:"mailto:jitendrabiswas12344@gmail.com",

        },
        {
            icon:<FaLinkedinIn  className='text-5xl dark:bg-zinc-900 p-1 rounded' />,
            icon_name:"Linkedin",
            contact_name:"Jitendra Biswas",
            link:"https://www.linkedin.com/in/jitendra-biswas-603206361/",

        },
        {
            icon:<FaGithub  className='text-5xl dark:bg-zinc-900 p-1 rounded' />,
            icon_name:"Github",
            contact_name:"Jitendra Biswas",
            link:"https://github.com/jitendra-biswas",

        },
        {
            icon:<PiReadCvLogo  className='text-5xl dark:bg-zinc-900 p-1 rounded' />,
            icon_name:"Resume/CV",
            contact_name:"View Resume",
            link:"https://drive.google.com/file/d/13Ll5_7_8hJAZqcssT1ocmAfkardGxPNT/view?usp=drive_link",

        }
    ]

    const cardRef = useRef(null);

    gsap.registerPlugin(ScrollTrigger)

    useGSAP(() => {
  gsap.from(cardRef.current, {
    opacity: 0,
    y: 80,
   delay:0.2,
   scrollTrigger:{
        trigger:cardRef.current,
        scroller:"body",
        start:"top 80%"
      }
  });
});

  return (
   <>
    <div id="contact" ref={cardRef} className='py-20 h-fit'>
        <h1 className='heading text-3xl font-semibold mb-10'>Get In Touch</h1>

       <div className='flex flex-wrap gap-5 px-3'>
         {contactDetail.map((contact,idx:number)=>{
            return (

                <motion.div key={idx} whileHover={{scale:1.1}}>
                    <Link   href={contact.link} target='_blank' className=" w-fit card flex items-center gap-3 bg-popover border-2 dark:border-[#1f1f1f] p-2 rounded-xl ">
            <div className="left">{contact.icon}</div>
            <div className="right">
                <p className='text-sm text-zinc-400'>{contact.icon_name}</p>
                <p>{contact.contact_name}</p>
            </div>
        </Link>
                </motion.div>
            )
        })}
       </div>
    </div>
   </>
  )
}

export default page
