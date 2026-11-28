import { Suspense, lazy } from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'

// Above-the-fold sections load immediately with the initial chunk
// Everything below the fold is code-split into its own lazy chunk
const About = lazy(() => import('./components/About/about.jsx'))
const Service = lazy(() => import('./components/Services/Service.jsx'))
const Trusted_brand = lazy(() => import('./components/Trusted_brand/Trusted_brand.jsx'))
const Why_us = lazy(() => import('./components/Why_US/Why_us.jsx'))
const Our_process = lazy(() => import('./components/Our_Procsess/Our_process.jsx'))
const Project = lazy(() => import('./components/Project/Project.jsx'))
const Our_Tech = lazy(() => import('./components/Our_Tech/Our_Tech.jsx'))
const Client_Review = lazy(() => import('./components/Client_Reviews/Client_Review.jsx'))
const FAQ = lazy(() => import('./components/FAQ/FAQ.jsx'))
const Contact = lazy(() => import('./components/Contact/Contact.jsx'))
const Footer = lazy(() => import('./components/Footer/Footer.jsx'))

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Suspense fallback={null}>
        <About />
        <Service />
        <Trusted_brand />
        <Why_us />
        <Our_process />
        <Project />
        <Our_Tech />
        <Client_Review />
        <FAQ />
        <Contact />
        <Footer />
      </Suspense>
    </>
  )
}

export default App
