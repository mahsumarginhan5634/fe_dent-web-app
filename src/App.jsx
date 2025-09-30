import './App.css'
import Navbar from "./components/Navbar.jsx";
import {BrowserRouter as Router} from "react-router-dom";
import PageRoutes from "./route/PageRoutes.jsx";

function App() {
  return (
    <>
        <Router>
            <Navbar/>
            <main className={"p-20 bg-gradient-to-br from-white via-sky-50 to-slate-50 min-h-screen flex items-center justify-center p-6"}>
                <PageRoutes/>
            </main>
        </Router>
    </>
  )
}

export default App
