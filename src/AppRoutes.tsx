import { Routes, Route } from 'react-router-dom';
import Homepage from './components/homepage/homepage';
import Contact from './components/contact/contact';
import FormalEducation from './components/formalEducation/formalEducation';
import Experience from './components/experience/experience';
import Projects from './components/projects/projects';
import Tools from './components/tools/tools';

export default function AppRoutes() {
    return (
        <Routes>
            <Route path='/' element={<Homepage />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/formalEducation' element={<FormalEducation />} />
            <Route path='/experience' element={<Experience />} />
            <Route path='/projects' element={<Projects />} />
            <Route path='/tools' element={<Tools />} />
        </Routes>
    );
}