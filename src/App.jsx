import './App.css'
import BackToTop from './BackToTop'
import Banner from './Banner'
import CategoryBar from './CategoryBar'
import Collections from './Collections'
import Navbar from './Components/Navbar'
import CustomizeJewellery from './CustomizeJewellery'
import Footer from './Footer'
import JewelleryHelp from './JewelleryHelp'
import LiveRates from './LiveRates'
import Reviews from './Reviews'
import ServiceHighlights from './ServicesHighlights'
import ShopByCategory from './ShopByCategory'
import ShopByGender from './ShopByGender'

function App() {

  return (
    <>
      <BackToTop />
      <LiveRates/>
      <Navbar />
      <CategoryBar />
      <Banner />
      <Collections />
      <ShopByCategory />
      <CustomizeJewellery />
      <ShopByGender />
      <ServiceHighlights />
      <JewelleryHelp />
      <Reviews/>
      <Footer/>
    </>
  )
}

export default App
