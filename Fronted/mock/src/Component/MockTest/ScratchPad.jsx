import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";

const ScratchPad = () => {
  const { t } = useTranslation();
  const canvasRef = useRef(null);
  const [drawing, setDrawing] = useState(false);
  const [tool, setTool] = useState("pen");

  const startDraw = (e) => {
    setDrawing(true);
    draw(e);
  };

  const endDraw = () => {
    setDrawing(false);
    const ctx = canvasRef.current.getContext("2d");
    ctx.beginPath();
  };

  const draw = (e) => {
    if (!drawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    ctx.lineWidth = tool === "eraser" ? 20 : 2;
    ctx.lineCap = "round";
    ctx.strokeStyle = tool === "eraser" ? "#0b1020" : "#ffffff";

    const rect = canvas.getBoundingClientRect();
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const clearBoard = () => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
  };

  return (
    <div className="bg-[#0d1526] border border-white/10 rounded-2xl p-4 shadow-lg w-[320px]">

      <div className="flex gap-2 mb-3">
        <button
          onClick={() => setTool("pen")}
          className={`px-3 py-1 rounded-lg text-sm ${
            tool === "pen"
              ? "bg-[#00e5c0] text-black"
              : "bg-white/10 text-slate-300"
          }`}
        >
          ✏️ {t("mock.pencil")}
        </button>

        <button
          onClick={() => setTool("eraser")}
          className={`px-3 py-1 rounded-lg text-sm ${
            tool === "eraser"
              ? "bg-red-500 text-white"
              : "bg-white/10 text-slate-300"
          }`}
        >
          🧽 {t("mock.eraser")}
        </button>

        <button
          onClick={clearBoard}
          className="px-3 py-1 rounded-lg bg-white/10 text-slate-300 text-sm"
        >
          🗑 {t("mock.clear")}
        </button>
      </div>

      <canvas
        ref={canvasRef}
        width={300}
        height={400}
        className="bg-[#0b1020] border border-white/10 rounded cursor-crosshair"
        onMouseDown={startDraw}
        onMouseUp={endDraw}
        onMouseMove={draw}
        onMouseLeave={endDraw}
      />
    </div>
  );
};

export default ScratchPad;