import { useState, useRef, useEffect } from "react";
import asteriskGreen from "../assets/asterisk_green.png";

export function Game() {
    const canvasRef = useRef(null);

    const [pos] = useState(() => ({
        top: Math.floor(Math.random() * 68) + 13 + "%",  // от 13% до 80% (с учетом высоты самой надписи)
        left: Math.floor(Math.random() * 75) + 5 + "%",  // от 5% до 79%
      }));

    useEffect(()=>{
        const canvas = canvasRef.current
        if (!canvas) return;

        const rect = canvas.parentElement.getBoundingClientRect()
        canvas.width = rect.width;
        canvas.height = rect.height;

         // 2. Затем получаем контекст и заливаем защитный слой градиентом
         const ctx = canvas.getContext("2d");
         ctx.fillStyle = "#F7F5F2";
         ctx.fillRect(0, 0, canvas.width, canvas.height);

         // заливае декор затерку поверх слоя бежевого не дырой а поверх
         ctx.fillStyle = "#E1F599"; // Подставь свой HEX-код зелёного цвета
         const spots = [[0.45, 0.48], [0.50, 0.44], [0.55, 0.49], [0.52, 0.55], [0.46, 0.54], [0.49, 0.50]];
         spots.forEach(([px, py]) => {
             ctx.beginPath();
             ctx.arc(canvas.width * px, canvas.height * py, 28, 0, Math.PI * 2);
             ctx.fill();
         });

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
        <div id="loalty" className="game_and_loalty_cont">
            <div className="loalty_cont">
                <div className="loalty_inner">
                    <div className="loalty_title">
                        <div className="our">Наша</div>
                        программа лояльности</div>
                    <div className="loalty_options">
                        <div className="loalty_option">Первый визит</div>
                        <div className="loalty_option">Бонус в игре</div>
                        <div className="loalty_option">Баллы за друга</div>
                        <div className="loalty_option">Комплексы</div>
                    </div>
                    <div className="options_description">
                        <div className="optioncss option_game">Промокод из игры дает дополнительную скидку и может суммироваться с другими бонусами. Можно использовать один раз.</div>
                        <div className="optioncss option_frined">Баллы за друга - когда по вашему приглашению к нам приходит ваш друг или подруга, мы открываем для вас бонусный счет, на который зачисляется 10% с каждого чека друга. Вы можете оплачивать баллами до 70% своего чека.</div>
                        <div className="optioncss option_complex">Выгодные предложения на комплексы из нескольких зон.</div>
                    </div>
                </div>
            </div>

            <div className="game_cont">
                <div className="game_decor"></div>
                <div className="game_decor2"></div>
                <div className="game_description">Игра, где спрятан промокод (потрите)</div>
                <div className="secret_prize" style={{ position: "absolute", top: pos.top, left: pos.left }}>
                    Epil10
                </div>
                <canvas ref={canvasRef} className="game"></canvas>
            </div>

        </div>
    )
}