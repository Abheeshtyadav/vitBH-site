import { Route , Routes } from "react-router-dom";
import Home from './pages/Home';
import Review from './pages/Review';
import Post from './pages/Post'
import Navbar from "./components/navbar";
import FourOFour from "./pages/404";
function App(){
  return(
    <>
    <Navbar />

    

    

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/post" element={<Post />} />
      <Route path="/review/:id" element={<Review />}/> 
      <Route path="/*" element={<FourOFour />}/>
    </Routes>
    
    </>
  )
}

export default App