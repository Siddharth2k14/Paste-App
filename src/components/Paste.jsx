import { Calendar, Copy, Eye, PencilLine, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react"; // Import useState
import { removeFromPastes } from "../redux/pasteSlice";
import { FormatDate } from "../utlis/formatDate";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState(""); // State to hold the search term

  const handleDelete = (id) => {
    dispatch(removeFromPastes(id));
  };

  // Filter pastes based on search term (by title or content)
  const filteredPastes = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full h-full py-10 max-w-[1200px] mx-auto px-5 lg:px-0">
      <div className="flex flex-col gap-y-3">
        {/* Search */}
        <div className="w-full flex gap-3 px-4 py-2 rounded-md border border-slate-300 bg-white mt-6 dark:border-slate-700 dark:bg-slate-900">
          <input
            type="search"
            placeholder="Search paste here..."
            className="focus:outline-none w-full bg-transparent text-slate-900 placeholder:text-slate-400 dark:text-slate-100"
            value={searchTerm} // Bind the input to searchTerm state
            onChange={(e) => setSearchTerm(e.target.value)} // Update searchTerm on input change
          />
        </div>

        {/* All Pastes */}
        <div className="flex flex-col border border-slate-300 bg-white py-4 rounded-lg dark:border-slate-700 dark:bg-slate-900">
          <h2 className="px-4 text-4xl font-bold border-b border-slate-300 pb-4 dark:border-slate-700">
            All Pastes
          </h2>
          <div className="w-full px-4 pt-4 flex flex-col gap-y-5">
            {filteredPastes.length > 0 ? (
              filteredPastes.map((paste) => (
                <div
                  key={paste?._id}
                  className="border border-slate-300 w-full gap-y-6 justify-between flex flex-col sm:flex-row p-4 rounded-md dark:border-slate-700"
                >
                  {/* heading and Description */}
                  <div className="w-full sm:w-[50%] flex flex-col space-y-3">
                    <p className="text-4xl font-semibold ">{paste?.title}</p>
                    <p className="text-sm font-normal line-clamp-3 max-w-[80%] text-slate-600 dark:text-slate-400">
                      {paste?.content}
                    </p>
                  </div>

                  {/* icons */}
                  <div className="flex flex-col gap-y-4 sm:items-end">
                    <div className="flex gap-2 flex-wrap sm:flex-nowrap">
                      <button
                        className="p-2 rounded-md bg-white border border-slate-300 hover:bg-slate-50 group hover:border-blue-500 dark:bg-slate-800 dark:border-slate-600 dark:hover:bg-slate-700"
                        // onClick={() => toast.error("Not working")}
                      >
                        <a href={`/?pasteId=${paste?._id}`}>
                          <PencilLine
                            className="text-slate-700 group-hover:text-blue-500 dark:text-slate-200"
                            size={20}
                          />
                        </a>
                      </button>
                      <button
                        className="p-2 rounded-md bg-white border border-slate-300 hover:bg-slate-50 group hover:border-pink-500 dark:bg-slate-800 dark:border-slate-600 dark:hover:bg-slate-700"
                        onClick={() => handleDelete(paste?._id)}
                      >
                        <Trash2
                          className="text-slate-700 group-hover:text-pink-500 dark:text-slate-200"
                          size={20}
                        />
                      </button>

                      <button className="p-2 rounded-md bg-white border border-slate-300 hover:bg-slate-50 group hover:border-orange-500 dark:bg-slate-800 dark:border-slate-600 dark:hover:bg-slate-700">
                        <a href={`/pastes/${paste?._id}`} target="_blank">
                          <Eye
                            className="text-slate-700 group-hover:text-orange-500 dark:text-slate-200"
                            size={20}
                          />
                        </a>
                      </button>
                      <button
                        className="p-2 rounded-md bg-white border border-slate-300 hover:bg-slate-50 group hover:border-green-500 dark:bg-slate-800 dark:border-slate-600 dark:hover:bg-slate-700"
                        onClick={() => {
                          navigator.clipboard.writeText(paste?.content);
                          toast.success("Copied to Clipboard");
                        }}
                      >
                        <Copy
                          className="text-slate-700 group-hover:text-green-500 dark:text-slate-200"
                          size={20}
                        />
                      </button>
                    </div>

                    <div className="gap-x-2 flex ">
                      <Calendar className="text-slate-700 dark:text-slate-300" size={20} />
                      {FormatDate(paste?.createdAt)}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-2xl text-center w-full text-chileanFire-500">
                No Data Found
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Paste;
