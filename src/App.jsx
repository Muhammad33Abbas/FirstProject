
import { Routes, Route } from "react-router-dom";
import MainNavbar from "./Compontes/NavbarComp/MainNavbar";
import Footer from "./Compontes/footer/Footer";
import Home from "./Compontes/NavbarComp/Home";
import About from "./Compontes/NavbarComp/About";
import Contact from "./Compontes/NavbarComp/Contact";
import News from "./Compontes/NavbarComp/News";
// import TrialPage from "./Compontes/Usecontext/TrialPage";
import Scard from "./Compontes/Usecontext/Scard";
// import { TrialProvider } from "./Compontes/Usecontext/trialcontext";
// ✅ wrap app
import Trails from "./Compontes/NavbarComp/Trails";
import { useState } from "react";

function App() {

  const [count , setCount] = useState(0);
  return (
    <>
    {/* <TrialProvider>  */}
      <MainNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} /> 
        {/* <Route path="/trials" element={<TrialPage />} /> */}
        <Route path="/trials" element={<Trails/>}/>
        <Route path="/news" element={<News />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/shopingCard" element={<Scard />} />
      </Routes>
      <Footer /> 
    {/* // </TrialProvider>
    {/* <p>{count}</p>
<button onClick={() => setCount(count + 1 )}>Update</button> */}
    
    </>
  );
}

export default App;
