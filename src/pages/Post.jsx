import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Post() {
  const [name, setname] = useState("");
  const [review, setreview] = useState("");
  const [room, setroom] = useState("");
  const [block, setblock] = useState("");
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
    formData.append("block", block);
    if (img) {
      formData.append("img", img);
    }

    try {
      const res = await axios.post(
        "https://hostel-review-server.vercel.app/post/whatabheesht/tell",
        formData
      );

      if (res.status === 200 || res.status === 201) {
        navigate("/", { replace: true });
      }
    } catch (error) {
      console.error("Submission failed:", error);
      seterr(error.response?.data?.error || error.response?.data?.message || "Failed to submit review. Please try again.");
    } finally {
      setsub(false);
    }
  }

  return (
    <div className="min-h-screen  text-white flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-xl bg-neutral-950 border border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
        
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Write a Review
          </h1>
          <p className="text-sm text-neutral-400 mt-1.5">
            Share your candid room and hostel experience with other students.
          </p>
        </div>

        
        {err && (
          <div className="mb-6 p-3.5 rounded-xl bg-red-950/40 border border-red-800/60 text-red-300 text-sm flex items-center gap-2">
            <svg className="w-4 h-4 shrink-0 fill-current" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <span>{err}</span>
          </div>
        )}

        <form onSubmit={subb} className="space-y-5">
          
          <div>
            <label className="block text-xs font-semibold tracking-wider text-neutral-400 uppercase mb-2">
              Name <span className="text-neutral-500 font-normal">(Optional)</span>
            </label>
            <input
              type="text"
              placeholder="Leave blank for Anonymous"
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600 transition duration-150"
              onChange={(e) => setname(e.target.value)}
              value={name}
            />
          </div>

         
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold tracking-wider text-neutral-400 uppercase mb-2">
                Hostel Block *
              </label>
              <select
                name="block"
                id="block"
                value={block}
                required
                onChange={(e) => setblock(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3.5 py-3 text-white text-sm focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600 transition duration-150"
              >
                <option value="" disabled className="text-neutral-500">
                  Select block
                </option>
                <option value="Block 1(Boys Block)">Block 1 (Boys)</option>
                <option value="Premium Boys block">Premium Boys (Blocks 2–8)</option>
                <option value="Block 1(Girls block)">Block 1 (Girls)</option>
                <option value="Block 2(Girls block)">Block 2 (Girls)</option>
                <option value="Special block">Special Block</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold tracking-wider text-neutral-400 uppercase mb-2">
                Room Type *
              </label>
              <select
                name="room"
                id="room"
                value={room}
                required
                onChange={(e) => setroom(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3.5 py-3 text-white text-sm focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600 transition duration-150"
              >
                <option value="" disabled className="text-neutral-500">
                  Select room type
                </option>
                <option value="2 bedded">2 Bedded</option>
                <option value="3 bedded">3 Bedded</option>
                <option value="4 bedded">4 Bedded</option>
                <option value="6 bedded">6 Bedded</option>
                <option value="8 bedded">8 Bedded</option>
              </select>
            </div>
          </div>

          
          <div>
            <label className="block text-xs font-semibold tracking-wider text-neutral-400 uppercase mb-2">
              Review *
            </label>
            <textarea
              rows={4}
              required
              placeholder="How are the washrooms, Wi-Fi, ventilation, cleanliness, and wardens?"
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600 transition duration-150 resize-y min-h-[110px]"
              value={review}
              onChange={(e) => setreview(e.target.value)}
            />
          </div>

          
          <div>
            <label className="block text-xs font-semibold tracking-wider text-neutral-400 uppercase mb-2">
              Room Image <span className="text-neutral-500 font-normal">(Optional)</span>
            </label>
            <label className="flex flex-col items-center justify-center w-full p-4 border border-dashed border-neutral-800 hover:border-neutral-700 rounded-xl cursor-pointer bg-neutral-900/50 hover:bg-neutral-900 transition duration-150">
              <span className="text-xs text-neutral-400">
                {img ? (
                  <span className="text-green-400 font-medium">{img.name}</span>
                ) : (
                  "Click to upload room or block photo"
                )}
              </span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => setimg(e.target.files[0] || null)}
              />
            </label>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={sub}
              className="w-full py-3.5 px-6 rounded-2xl bg-green-700 hover:bg-green-600 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none text-white font-medium text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-green-950/30"
            >
              {sub ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Submitting Review...</span>
                </>
              ) : (
                "Post Review"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Post;