import Header from './components/Header'
import AboutMe from './components/AboutMe'
import ProfileList from './components/ProfileList'
import Footer from './components/Footer'
import profiles from './data/profiles'

// App only composes components: no layout or styling of its own.
function App() {
  // Declared here and passed down as a function prop (onContact).
  const handleContact = (name) => {
    alert(`Contacting ${name}`)
  }

  return (
    <>
      <Header />
      <AboutMe />
      <ProfileList profiles={profiles} onContact={handleContact} />
      <Footer />
    </>
  )
}

export default App
