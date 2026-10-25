import Top from "../components/home/top"
import anime from "../assets/anime.jpg"
function Home() {
    return (

        <div className="flex justify-center border-2 h-full w-full p-4 bg-amber-50">
            <div>
                <div className="border-1 rounded-2xl">
                <img src={anime} className="rounded-2xl">
                
                </img>
                
                </div>
                <div>
                    <p>Hi lol</p>


                </div>


            </div>




        </div>


    )
}

export default Home