import { Link } from "react-router-dom"

function Navbar() {
    return (
        <>
            <div className="flex justify-center sticky top-1 z-50 ml-5 mr-5 mt-2 ">
                <div className="bg-black p-3 rounded-2xl md:w-1/2 w-full">
                    <div className="text-white flex justify-between">
                        <div className="p-1.5">
                            <h1 className="font-bold">Vit Bhopal hostel</h1>
                        </div>



                        <div className="flex gap-2 md:gap-4">
                            <div className="hover:bg-white hover:text-black transition-all rounded-2xl p-1.5 duration-300 hover:underline decoration-dotted">
                                <Link to='/'>Home</Link>

                            </div>
                            
                            <div className="hover:bg-white hover:text-black rounded-2xl p-1.5 duration-300 hover:underline decoration-dotted">
                                <Link to='/post'>Post</Link>

                            </div>
                            
                            <div className="hover:bg-white hover:text-black rounded-2xl p-1.5 duration-300 hover:underline decoration-dotted">
                                <Link to='/about'>About</Link>
                            </div>

                        </div>
                    </div>


                </div>
            </div>
        </>
    )
}

export default Navbar