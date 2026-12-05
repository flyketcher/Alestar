import Header from './components/Header/Header'
import Banner from './components/Banner/Banner'
import AboutUs from './components/AboutUs/AboutUs'
import Services from './components/services/services'
import AboutServices from './components/AboutServices/AboutServices'
import Advantages from './components/Advantages/Advantages'
import Contacts from './components/Contacts/Contacts'
import Footer from './components/Footer/Footer'
import './App.css'

function App() {
  return (
    <>
      <Header />
      <main>
        <Banner />
        <AboutUs />
        <Services />
        <AboutServices />
        <Advantages />
        <Contacts />
      </main>
      <Footer />
    </>
  )
}
export default App