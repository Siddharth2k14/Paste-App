import { Copy } from "lucide-react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import MarkdownPreview from "./MarkdownPreview";

const ViewPaste = () => {
  const { id } = useParams();

  const pastes = useSelector((state) => state.paste.pastes);
  const paste = pastes.find((item) => item._id === id);

  if (!paste) {
    return (
      <div className="w-full max-w-[1200px] mx-auto px-5 py-10 text-center text-slate-600 dark:text-slate-300">
        Paste not found.
      </div>
    );
  }

  return (
    <div className="w-full h-full py-10 max-w-[1200px] mx-auto px-5 lg:px-0">
      <div className="flex flex-col gap-y-5 items-start">
        <input
          type="text"
          placeholder="Title"
          value={paste.title}
          disabled
          className="w-full text-slate-900 border border-slate-300 bg-white rounded-md p-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        />
        <div
          className="w-full flex flex-col items-start relative overflow-hidden rounded-lg border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900"
        >
          <div
            className="w-full rounded-t flex items-center justify-between gap-x-4 px-4 py-2 border-b border-slate-300 dark:border-slate-700"
          >
            <div className="w-full flex gap-x-[6px] items-center select-none group">
              <div className="w-[13px] h-[13px] rounded-full flex items-center justify-center p-[1px] overflow-hidden bg-[rgb(255,95,87)]" />

              <div
                className={`w-[13px] h-[13px] rounded-full flex items-center justify-center p-[1px] overflow-hidden bg-[rgb(254,188,46)]`}
              />

              <div className="w-[13px] h-[13px] rounded-full flex items-center justify-center p-[1px] overflow-hidden bg-[rgb(45,200,66)]" />
            </div>
            {/* Circle and copy btn */}
            <div
              className={`w-fit rounded-t flex items-center justify-between gap-x-4 px-4`}
            >
              {/*Copy  button */}
              <button
                className="flex justify-center items-center text-slate-600 transition-all duration-300 ease-in-out group dark:text-slate-300"
                onClick={() => {
                  navigator.clipboard.writeText(paste.content);
                  toast.success("Copied to Clipboard");
                }}
              >
                <Copy className="group-hover:text-sucess-500" size={20} />
              </button>
            </div>
          </div>

          <MarkdownPreview content={paste.content} className="w-full p-5" />
        </div>
      </div>
    </div>
  );
};

export default ViewPaste;
