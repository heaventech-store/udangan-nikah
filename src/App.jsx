import { useState } from "react"

import CoverGate from "./components/CoverGate"
import HeroVideo from "./components/HeroVideo"
import Story from "./components/Story"
import Gallery from "./components/Gallery"
import Wish from "./components/Wish"
import GiftSection from "./components/GiftSection"
import Closing from "./components/Closing"
import Footer from "./components/Footer"


export default function App() {
  const [opened, setOpened] = useState(false)

  return (
    <main className="bg-black text-white font-wedding max-w-[430px] mx-auto overflow-hidden">

      {/* STEP 1 – COVER GATE */}
      {!opened && (
        <CoverGate onOpen={() => setOpened(true)} />
      )}

      {/* STEP 2 – ISI UNDANGAN */}
      {opened && (
        <>
          <HeroVideo />
          <Story />
          <Gallery />
          <Wish/>
          <GiftSection/>
          <Closing/>
          <Footer/>
          
        </>
      )}

    </main>
  )
}
