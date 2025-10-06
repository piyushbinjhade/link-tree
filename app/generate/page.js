"use client"
import React, { useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { ToastContainer, toast } from 'react-toastify'

function GenerateContent() {
    const searchParams = useSearchParams()  // ✅ FIXED

    const [links, setLinks] = useState([{ link: "", linktext: "" }])
    const [handle, setHandle] = useState(searchParams.get('handle') || "")
    const [pic, setPic] = useState("")
    const [desc, setdesc] = useState("")

    const handleChange = (index, link, linktext) => {
        setLinks(prev =>
            prev.map((item, i) => (i === index ? { link, linktext } : item))
        )
    }

    const addLink = () => {
        setLinks([...links, { link: "", linktext: "" }])
    }

    const submitLinks = async (links, handle) => {
        const raw = JSON.stringify({ links, handle, pic, desc })
        try {
            const response = await fetch("/api/add", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: raw,
            })
            const result = await response.json()

            if (result.success) {
                toast.success(result.message)
                setLinks([{ link: "", linktext: "" }])
                setPic("")
                setHandle("")
                setdesc("")
            } else {
                toast.error(result.message)
            }
        } catch (err) {
            console.error(err)
            toast.error("Something went wrong")
        }
    }

    return (
        <>
            <ToastContainer />
            <div className='bg-slate-400 min-h-screen grid grid-cols-2'>
                <div className="flex flex-col justify-start items-center pt-24 ">
                    <div className="flex flex-col gap-5 my-5">
                        <h1 className="font-black text-4xl text-slate-900">Create your BitTree</h1>

                        <div className="item">
                            <h2 className="font-semibold text-2xl text-slate-800">Step 1: Claim your Handle</h2>
                            <div className="mx-4">
                                <input
                                    value={handle}
                                    onChange={e => setHandle(e.target.value)}
                                    className="bg-white px-4 py-2 my-2 focus:outline-slate-400 rounded-full"
                                    type="text"
                                    placeholder="Choose a Handle"
                                />
                            </div>
                        </div>

                        <div className="item">
                            <h2 className="font-semibold text-2xl text-slate-800">Step 2: Add Links</h2>
                            {links.map((item, index) => (
                                <div key={index} className="mx-4">
                                    <input
                                        value={item.linktext}
                                        onChange={e => handleChange(index, item.link, e.target.value)}
                                        className="bg-white px-4 py-2 my-2 focus:outline-slate-400 rounded-full"
                                        type="text"
                                        placeholder="Enter link text"
                                    />
                                    <input
                                        value={item.link}
                                        onChange={e => handleChange(index, e.target.value, item.linktext)}
                                        className="bg-white px-4 py-2 my-2 focus:outline-slate-400 rounded-full"
                                        type="text"
                                        placeholder="Enter link"
                                    />
                                </div>
                            ))}
                            <button
                                onClick={addLink}
                                className="p-5 py-2 mx-2 bg-slate-900 text-white font-bold rounded-3xl"
                            >
                                + Add Link
                            </button>
                        </div>

                        <div className="item">
                            <h2 className="font-semibold text-2xl text-slate-800">Step 3: Add Picture and Description</h2>
                            <div className="mx-4 flex flex-col">
                                <input
                                    value={pic}
                                    onChange={e => setPic(e.target.value)}
                                    className="bg-white px-4 py-2 my-2 focus:outline-slate-400 rounded-full"
                                    type="text"
                                    placeholder="Enter link to your picture"
                                />
                                <input
                                    value={desc || ""}
                                    onChange={e => setdesc(e.target.value)}
                                    className="bg-white px-4 py-2 my-2 focus:outline-slate-400 rounded-full"
                                    type="text"
                                    placeholder="Enter description"
                                />
                                <button
                                    disabled={!pic || !handle || !links[0].linktext}
                                    onClick={() => submitLinks(links, handle)}
                                    className="disabled:bg-slate-500 p-5 py-2 mx-2 bg-slate-900 text-white font-bold rounded-3xl w-fit my-5"
                                >
                                    Create your BitTree
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col2 w-full h-169">
                    <img className='h-full w-full object-cover' src="/generate.webp" alt="Generate your links" />
                </div>
            </div>
        </>
    )
}

export default function Generate() {
    return (
        <Suspense fallback={<div className="flex justify-center items-center min-h-screen">Loading...</div>}>
            <GenerateContent />
        </Suspense>
    )
}