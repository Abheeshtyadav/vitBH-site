import anime from '../../assets/anime.jpg'
function Lay(){
    return(
        <>
        <div>
            <div className="grid grid-flow-col grid-rows-9 md:grid-rows-5 gap-2">
                <div className="row-span-4 flex justify-center">
                    <img src={anime} className='rounded-2xl'></img>
                </div>
                <div className="bg-gray-900 border-2 rounded-2xl border-gray-950 wrap-break-word ">
                    <p>Hi lol</p>
                </div>
                <div className="bg-gray-800 border-1 rounded-2xl border-gray-950 p-2 text-white">
                    <h1>Air Conditioning</h1>
                    <p className='text-green-500'>Yes</p>
                </div>
                <div className="bg-gray-800 border-1 rounded-2xl border-gray-950"></div>
                <div className="bg-gray-800 border-1 rounded-2xl border-gray-950"></div>
                <div className="bg-gray-800 border-1 rounded-2xl border-gray-950"></div>
                <div className="bg-gray-800 border-1 rounded-2xl border-gray-950"></div>
            </div>
        </div>
        </>
    )
}

export default Lay


//wifi , mess , Air Conditioning , Laundry service , Connectivity