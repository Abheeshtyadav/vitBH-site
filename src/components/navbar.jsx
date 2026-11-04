import { Link } from "react-router-dom"
import { FaHome } from "react-icons/fa";
import { MdPostAdd } from "react-icons/md";
import { FcAbout } from "react-icons/fc";
function Navbar() {
    return (
        <>
            <div className="flex justify-center sticky top-1 z-50 ml-5 mr-5 mt-2 ">
                <div className="bg-black p-3 rounded-2xl md:w-1/2 w-full opacity-85">
                    <div className="text-white flex justify-between">
                        <div className="p-1.5">
                            <h1 className="font-bold opacity-100">Vit Bhopal hostel</h1>
                        </div>



                        <div className="flex gap-2 md:gap-4">
                            <div className="hover:bg-white hover:text-black flex transition-all rounded-2xl p-1.5 duration-300 hover:underline decoration-dotted opacity-100">
                                <div className="flex justify-between text-xl">
                                    <FaHome  />
                                </div>
                                <div className="flex">
                                
                                <Link to='/'> Home</Link>

                                </div>
                                

                            </div>
                            
                            <div className="hover:bg-white opacity-100 flex hover:text-black rounded-2xl p-1.5 duration-300 hover:underline decoration-dotted">
                                <div className="flex justify-between text-xl">
                                    <MdPostAdd />
                                </div>
                                <div>
                                     <Link to='/post'>Post</Link>

                                </div>
                                

                            </div>
                            
{/*                             <div className="hover:bg-white opacity-100 flex hover:text-black rounded-2xl p-1.5 duration-300 hover:underline decoration-dotted">
                                <div className="flex justify-between text-xl">
                                    <FcAbout />
                                </div>
                                <div>
                                    <Link to='/about'>About</Link>

                                </div>
                                
                            </div> */}

                        </div>
                    </div>


                </div>
            </div>
        </>
    )
}

export default Navbar