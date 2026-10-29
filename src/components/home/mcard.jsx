import bh1 from '../../assets/block1.jpeg'
import bh from '../../assets/restb.jpeg'
import gh1 from '../../assets/gh1.jpeg'
import gh2 from '../../assets/gh2.jpeg'
import specialb from '../../assets/sbg.jpeg'
import { Link } from 'react-router-dom'
function HostelCard(props) {
  return (
    <div className="bg-black p-4 rounded-3xl max-w-sm w-full shadow-md flex flex-col gap-3">
      {/* Constrained Image Wrapper */}
      <div className="h-48 w-full overflow-hidden rounded-2xl bg-amber-500/20">
        <img
          src={props.img}
          alt="Hostel Block 1"
          className="w-full h-full object-cover rounded-2xl hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Action / Link Section */}
      <div className="flex justify-center pt-1">
        <div>
          <h1>{props.block}</h1>
        </div>
        <Link
          to={props.lin}
          className="w-full text-center bg-black hover:bg-slate-800 text-white font-medium py-2 px-4 rounded-xl transition-colors duration-200 shadow-sm"
        >
          See reviews
        </Link>
      </div>
    </div>
  );
}

export default HostelCard;