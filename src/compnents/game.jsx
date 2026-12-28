import { useState, useRef, useEffect } from "react";

export function Game() {
    const canvasRef = useRef(null);

    const [pos] = useState(() => ({
        top: `${Math.floor(Math.random() * 75) + 5}%`,  // от 5% до 79%
        left: `${Math.floor(Math.random() * 75) + 5}%`, // от 5% до 79%
      }));
      
    useEffect(()=>{
        const canvas = canvasRef.current
        if (!canvas) return;

        const rect = canvas.parentElement.getBoundingClientRect()
        canvas.width = rect.width;
        canvas.height = rect.height;

         // 2. Затем получаем контекст и заливаем защитный слой градиентом
         const ctx = canvas.getContext("2d");
         ctx.fillStyle = "#4e4a4a";
         ctx.fillRect(0, 0, canvas.width, canvas.height);

        // 3. Включаем режим «ластика»
        ctx.globalCompositeOperation = "destination-out";
        ctx.lineWidth = 45;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        let isDrawing = false;

        // Считаем координаты курсора или пальца
        const getPos = (e) => {
            const r = canvas.getBoundingClientRect();
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            
            // Учитываем масштаб при ресайзе окна
            const scaleX = canvas.width / r.width;
            const scaleY = canvas.height / r.height;

            return {
                x: (clientX - r.left) * scaleX,
                y: (clientY - r.top) * scaleY
            };
        };

        const start = (e) => {
            isDrawing = true;
            const pos = getPos(e);
            ctx.beginPath();
            ctx.moveTo(pos.x, pos.y);
        };

        const move = (e) => {
            if (!isDrawing) return;
            if (e.cancelable) e.preventDefault(); // блокируем скролл страницы при стирании на телефоне
            const pos = getPos(e);
            ctx.lineTo(pos.x, pos.y);
            ctx.stroke();
        };

        const stop = () => {
            isDrawing = false;
        };


        // Мышь / тачпад
        canvas.addEventListener("mousedown", start);
        canvas.addEventListener("mousemove", move);
        window.addEventListener("mouseup", stop);

        // Сенсорный экран (смартфон)
        canvas.addEventListener("touchstart", start, { passive: false });
        canvas.addEventListener("touchmove", move, { passive: false });
        window.addEventListener("touchend", stop);

        return () => {
            canvas.removeEventListener("mousedown", start);
            canvas.removeEventListener("mousemove", move);
            window.removeEventListener("mouseup", stop);
            canvas.removeEventListener("touchstart", start);
            canvas.removeEventListener("touchmove", move);
            window.removeEventListener("touchend", stop);
        };


    }, [])

    return (
        <div className="game_cont">
            <div className="game_description">Игра, где спрятан промокод</div>
            <div className="secret_prize" style={{ position: "absolute", top: pos.top, left: pos.left }}>
                Epil10
            </div>
            <canvas ref={canvasRef} className="game"></canvas>
        </div>
    )
}