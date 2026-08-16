import './App.css'

import {BrowserRouter , Routes , Route} from "react-router-dom"

import Home from './pages/Home'
import About from './pages/About'
import Courses from './pages/Courses'
import Instructors from './pages/Instructors'
import Contact from './pages/Contact'
import CourseDetails from './pages/CourseDetails'
import InstructorDetail from './pages/InstructorDetails'

import Navbar from './components/Navbar'
import NotFound from './pages/NotFound'
import Footer from './components/Footer'

function App() {

  return (
  
    <BrowserRouter>
    
    <Navbar />
    
    <Routes>

    <Route path="/" element={<Home />} />
    <Route path='/about' element={<About />} />
    <Route path='/contact' element={ <Contact />} />
    <Route path='/courses' element={ <Courses />} />
    <Route path='/courses/:id' element={<CourseDetails />}/>
    <Route path='/instructors' element={ <Instructors />} />
    <Route path='/instructors/:id' element={ <InstructorDetail />} />
    <Route path='*' element={ <NotFound />} />
  

    </Routes>

    <Footer />

    </BrowserRouter>

   
  )
}

export default App
