import { Route , Routes } from "react-router-dom";
import Home from './pages/Home';
import Review from './pages/Review';
import Post from './pages/Post'
import Navbar from "./components/navbar";

function App(){
  return(
    <>
    <Navbar />

    

    

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/post" element={<Post />} />
      <Route path="/review" element={<Review />}/> 
    </Routes>
    
    </>
  )
}

export default App