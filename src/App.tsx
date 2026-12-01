import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom'
import { Home, Stories, Message, NotFound } from './pages/Index'
import './App.css'
import Navbar from './components/layout/Navbar'
import { I18nProvider } from './i18n/I18nContext'

function App() {
    return (
        <Router>
            <I18nProvider>
                {/* Navbar Section */}
                <NavbarComponent />

                <Routes>
                    <Route path="/" element={ <Home/> }/>
                    <Route path="/our-moments" element={ <Stories/> }/>
                    <Route path="/send-message" element={ <Message/> }/>
                    <Route path="*" element={ <NotFound/> }/>
                </Routes> 
            </I18nProvider>
        </Router>
    )
}

function NavbarComponent() {
    const location = useLocation();
    const showNavbar = ['/', '/our-moments', '/send-message'].includes(location.pathname);

    return (
        showNavbar && 
        <Navbar>
            <h1 className="text-2xl font-bold">Navbar</h1>
        </Navbar>
    );

    // return showNavbar ? (
    //     <Navbar>
    //         <h1 className="text-2xl font-bold">Navbar</h1>
    //     </Navbar>
    // ) : null; 
}

export default App;