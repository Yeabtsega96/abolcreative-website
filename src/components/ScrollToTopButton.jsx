import { useEffect } from "react";
import { useState } from "react"
import { FaArrowUp } from "react-icons/fa";

import "./ScrollToTopButton.css"


const ScrollToTopButton = () => {
  const [ showButton, setShowButton ] = useState(false);

  useEffect(()=> {
    const handleScroll = () => {
      setShowButton(window.scrollY > 400)
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "auto",
    })
  }

  return (
    <button 
      type="button"
      onClick={scrollToTop}
      className={`scroll-top ${showButton} ? "show" : ""`}
    >
      <FaArrowUp />
    </button>
  )
}

export default ScrollToTopButton