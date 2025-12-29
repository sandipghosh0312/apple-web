import { Features, Footer, Hero, Highlights, Navbar, Performance, ProductViewer, Showcase } from './components';
import { ScrollTrigger } from 'gsap/all';
import gsap from "gsap";


gsap.registerPlugin(ScrollTrigger);

const App = () => {
  return (
    <main>
        <Navbar />
        <Hero />
        <ProductViewer />
        <Showcase />
        <Performance />
        <Features />
        <Highlights />
        <Footer />
    </main>
  )
}

export default App