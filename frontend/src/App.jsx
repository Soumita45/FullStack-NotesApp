import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/login'
import Register from './pages/Register'
import Home from './pages/Home'
import Footer from './compontes/Footer'
import Navbar from './compontes/Navbar'
import Hero from './section/Hero'
import Features from './section/Features'
import VerifyEmail from './pages/VerifyEmail'
// import DashboardApp from './pages/DashboardApp'
import SideNavbar from './compontes/SideNavbar'
import Dashbord from './compontes/Dashbord'
import AddNote from './compontes/AddNote'
import NoteForm from './compontes/NoteFrom'
import NotesList from './compontes/NotesList'


function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/navbar' element={<Navbar />} />
          <Route path='/hero' element={<Hero />} />
          <Route path='/features' element={<Features />} />
          <Route path='/footer' element={<Footer />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/verify/:token' element={<VerifyEmail />} />
          {/* <Route path='/desbord' element={<DashboardApp/>}/> */}
          <Route path='/sideNavbar' element={<SideNavbar/>}/>
          <Route path='/deshbord' element={<Dashbord/>}/>
          <Route path='/addnotes' element={<AddNote/>}/>
          <Route path='/notesFrom' element={<NoteForm/>}/>
          <Route path='/notesList' element={<NotesList/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
