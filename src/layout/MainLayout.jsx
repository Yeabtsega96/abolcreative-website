import { Outlet } from "react-router-dom"
import NavBar from "../components/NavBar"
import Footer from "../components/Footer"
import ScrollToTopButton from "../components/ScrollToTopButton"

const MainLayout = () => {
  return (
    <>
      <NavBar />
        <Outlet />
      <Footer />
      <ScrollToTopButton />
    </>
  )
}

export default MainLayout