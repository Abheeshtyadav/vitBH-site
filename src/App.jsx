import { Route , Routes } from "react-router-dom";
import Home from './pages/Home';
import Review from './pages/Review';
import Post from './pages/Post'
import Navbar from "./components/navbar";
import FourOFour from "./pages/404";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
function App(){
  return(
    <>
    <Navbar />

    

    
    <SkeletonTheme baseColor="#202020" highlightColor="#444">
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/post" element={<Post />} />
      <Route path="/review/:id" element={<Review />}/> 
      <Route path="/*" element={<FourOFour />}/>
    </Routes>
    </SkeletonTheme>
    
    </>
  )
}

export default App