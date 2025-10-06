"use client"
import React, { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"

const Navabar = () => {
  const pathname = usePathname()
  const showNavbar = ["/"].includes(pathname)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (typeof window === "undefined") return

    let lastY = 0
    let timeoutId

    const handleScroll = () => {
      clearTimeout(timeoutId)
      const currentY = window.scrollY
      const diff = currentY - lastY

      if (Math.abs(diff) > 10) {
        if (diff > 0 && currentY > 100) {
          setVisible(false)
        } else if (diff < 0) {
          setVisible(true)
        }
        lastY = currentY
      }

      timeoutId = setTimeout(() => {
        lastY = currentY
      }, 100)
    }

    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      clearTimeout(timeoutId)
    }
  }, [])

  return (
    <>
      {showNavbar && (
        <motion.nav
          initial={{ y: 0 }}
          animate={{ y: visible ? 0 : -120 }}
          transition={{
            type: "tween",
            ease: "easeInOut",
            duration: 0.6,
          }}
          className="bg-white flex justify-between w-[90vw] fixed top-10 right-[5vw] rounded-full px-12 p-2 shadow-lg z-50"
        >
          <div className="logo flex gap-20 items-center">
            <Link href="/">
              <img
                className="nav-desktop-logo h-6"
                loading="eager"
                src="https://cdn.prod.website-files.com/666255f7f2126f4e8cec6f8f/66634daccb34e6d65a41c76d_download.svg"
                alt="Bittree Logo"
              />
            </Link>
            <ul className="flex gap-10 text-gray-700 font-medium">
              <Link href="/"><li>Products</li></Link>
              <Link href="/"><li>Templates</li></Link>
              <Link href="/"><li>Marketplace</li></Link>
              <Link href="/"><li>Learn</li></Link>
              <Link href="/"><li>Pricing</li></Link>
            </ul>
          </div>

          <div className="flex gap-2">
            <button className="login font-semibold text-ls bg-slate-300 p-4 rounded-lg hover:bg-slate-400 transition">
              Log in
            </button>
            <button className="signup font-semibold text-ls bg-[#1e2330] text-white px-5 rounded-full hover:bg-black transition">
              Sign up free
            </button>
          </div>
        </motion.nav>
      )}
    </>
  )
}

export default Navabar
