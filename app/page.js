"use client"
import React from 'react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function Page() {  // ✅ Fixed: default export with function declaration
  const router = useRouter()
  const [text, settext] = useState("")
  const createTree = () => {
    router.push(`/generate?handle=${text}`)
  }

  return (
    <main>
      <section className='bg-[#d2e823] min-h-[100vh] grid grid-cols-2'>
        <div className='items-center justify-center flex flex-col ml-[10vw] gap-4'>
          <p className='text-[#254f1a] font-bold text-7xl'>A link in bio built for you.</p>
          <p className='text-[#254f1a] text-lg my-4 font-semibold'>Join 70M+ people using Linktree for their link in bio. One link to help you share everything you create, curate and sell from your Instagram, TikTok, Twitter, YouTube and other social media profiles.</p>
          <div className="input flex gap-5">
            <input value={text} onChange={(e) => settext(e.target.value)} className='px-4 py-2 bg-white focus:outline-green-800 rounded-md' type="text" placeholder='Enter your Handle' />
            <button onClick={() => createTree()} className='bg-[#254f1a] rounded-full px-5 py-4 text-white font-bold'>Get started for free</button>
          </div>
        </div>
        <div className='items-center justify-center flex flex-col mr-[10vw]'>
          <img src="tree.png" alt="homepage image" />
        </div>
      </section>
      <section className='bg-[#2665d6] min-h-[100vh]'>
        <div className='grid grid-cols-2 place-items-center'>
          <div>
            <img width={290} className='h-120 p-3 my-20 ' src="page2.png" alt="" />
          </div>

          <div className='p-1 justify-center flex flex-col'>
            <div className='text-[#d2e823] font-extrabold text-5xl '>Create and customize your Linktree in minutes</div>
            <div className='p-1 my-3 text-white font-bold'>Connect all your content across social media, websites, stores and more in one link in bio. Customize every detail or let Linktree automatically enhance it to match your brand and drive more clicks.</div>

            <Link href="/">
              <button className='bg-[#d2e823] rounded-full font-semibold w-fit p-2 px-12'>
                Get started for free
              </button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}