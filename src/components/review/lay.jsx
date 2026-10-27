import anime from '../../assets/anime.jpg'
function Lay(props){
    const a = "no"
    return(
        <>
        <div>
            <div className="grid grid-flow-col grid-rows-10 md:grid-rows-5 gap-2">
                <div className="row-span-4 flex justify-center max-h-125">
                    <img src={props.img} className='rounded-2xl'></img>
                </div>
                <div className="bg-gray-900 border-2 rounded-2xl border-gray-950 wrap-break-word text-white p-3">
                    <div>
                        <h1 className='text-3xl'>Rooms</h1>

                    </div>
                    <div>
                         <p>{props.rooms}</p>

                    </div>
                    
                   
                </div>
                <div className="bg-gray-800 border-1 rounded-2xl border-gray-950 text-white p-3">
                    <h1 className='text-2xl'>Mess</h1>
                    <p>{props.mess}</p>
                    
                </div>
                <div className="bg-gray-800 border-1 rounded-2xl border-gray-950  text-white p-3">
                    <h1 className='text-2xl'>Air Conditioning</h1>
                    <p className='text-green-600'>{props.air}</p>
                </div>
                <div className="bg-gray-800 border-1 rounded-2xl border-gray-950 text-white p-3">
                    <h1 className='text-2xl'>Connectivity</h1>
                    <p>{props.wifi}</p>
                </div>
                
                <div className="bg-gray-800 border-1 rounded-2xl border-gray-950 text-white p-3">
                    <h1 className='text-2xl'>laundry</h1>
                    <p>{props.laundry}</p>
                </div>
                <div className="bg-gray-800 border-1 rounded-2xl border-gray-950 text-white p-3">
                    <h1 className='text-2xl'>Extra</h1>
                    <p>{props.extra}</p>
                </div>
            </div>
        </div>
        </>
    )
}

export default Lay


//wifi , mess , Air Conditioning , Laundry service , Connectivity