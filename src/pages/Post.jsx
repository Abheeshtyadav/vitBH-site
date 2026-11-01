import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Post() {
  const [name, setname] = useState("");
  const [review, setreview] = useState("");
  const [room, setroom] = useState("");
  const [block , setblock] = useState("");
  const [img, setimg] = useState(null);
  const [sub, setsub] = useState(false);
  const [err, seterr] = useState("");
  const navigate = useNavigate();

  async function subb(e) {
    e.preventDefault();
    setsub(true);
    seterr(""); 

    
    const formData = new FormData();
    formData.append("name", name);
    formData.append("review", review);
    formData.append("room", room);
    formData.append("block" , block);
    if (img) {
      formData.append("img", img);
    }

    try {
      const res = await axios.post("https://hostel-review-server.vercel.app/post/whatabheesht/tell", formData);

      if (res.status === 200 || res.status === 201) {
        console.log(res)
        navigate("/", { replace: true });
      }
    } catch (error) {
      console.error("Submission failed:", error);
      seterr(error.response?.data?.message || "Error occurred, please try again.");
    } finally {
      setsub(false);
    }
  }

  return (
    <>
      <h1 className="text-white">I am working on a better ui for this page</h1>
      <form onSubmit={subb}>
        <h1 className="text-white">Name</h1>
        <input
          placeholder="Enter your name"
          className="bg-black text-white"
          required
          onChange={(e) => setname(e.target.value)}
          value={name}
        />

        <div>
          <textarea
            className="bg-black text-white my-2 w-1/3"
            placeholder="Enter your review"
            required
            value={review}
            onChange={(e) => setreview(e.target.value)}
          />
        </div>

        <div>
          <select
            className="bg-black text-white"
            name="room"
            id="room"
            value={room}
            required
            onChange={(e) => setroom(e.target.value)}
          >
            <option value="" disabled>Select room type</option>
            <option value="2 bedded">2 bedded</option>
            <option value="3 bedded">3 bedded</option>
            <option value="4 bedded">4 bedded</option>
            <option value="6 bedded">6 bedded</option>
            <option value="8 bedded">8 bedded</option>
          </select>
        </div>

                <div>
          <select
            className="bg-black text-white"
            name="block"
            id="block"
            value={block}
            required
            onChange={(e) => setblock(e.target.value)}
          >
            <option value="" disabled>Select room type</option>
            <option value="Block 1(Boys Block)">Block 1(Boys Block)</option>
            <option value="Premium Boys block">Premium Boys block(block 2...8)</option>
            <option value="Block 1(Girls block)">Block 1(Girls block)</option>
            <option value="Block 2(Girls block)">Block 2(Girls block)</option>
            <option value="Special block">Special block</option>
          </select>
        </div>

        <div>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setimg(e.target.files[0])}
          />
        </div>

        <div>
          <button
            type="submit"
            className="bg-green-700 p-2 rounded-2xl mt-3 hover:cursor-pointer active:scale-75 disabled:opacity-50"
            disabled={sub}
          >
            {sub ? "Submitting..." : "Submit"}
          </button>
        </div>
      </form>

      {err && <h1 className="text-red-400 mt-2">{err}</h1>}
    </>
  );
}

export default Post;