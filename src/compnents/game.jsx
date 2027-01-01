import { useState, useRef, useEffect } from "react";
import asteriskGreen from "../assets/asterisk_green.png";

export function Game() {
    const canvasRef = useRef(null);

    const pos = {
        top: "65%",
        left: "20%", // справа (подбери от 70% до 85% в зависимости от длины самого промокода)
      };
      

    useEffect(()=>{
        const canvas = canvasRef.current
        if (!canvas) return;

        const rect = canvas.parentElement.getBoundingClientRect()
        canvas.width = rect.width;
        canvas.height = rect.height;

         // 2. Затем получаем контекст и заливаем защитный слой градиентом
         const ctx = canvas.getContext("2d");
         ctx.fillStyle = "white";
         ctx.fillRect(0, 0, canvas.width, canvas.height);

         // заливае декор затерку поверх слоя бежевого не дырой а поверх
         ctx.fillStyle = "#E1F599"; // Подставь свой HEX-код зелёного цвета
   
         const cx = canvas.width * 0.50; // позиция по горизонтали (0.50 = центр, 0.82 = правый нижний угол)
const cy = canvas.height * 0.50; // позиция по вертикали (0.50 = центр, 0.82 = правый нижний угол)
const s = Math.min(canvas.width, canvas.height) * 0.0028; // масштаб фигуры

ctx.save();
ctx.translate(cx, cy);
ctx.scale(s, s);
ctx.fillStyle = "#E1F599";

ctx.beginPath();
ctx.moveTo(-125, -45); // верхний левый закруглённый «нос»
ctx.bezierCurveTo(-135, -75, -80, -85, -45, -75); // плавный подъём верхней спинки
ctx.bezierCurveTo(-15, -82, 10, -72, 25, -45); // характерный бугорок сверху по центру
ctx.bezierCurveTo(65, -45, 115, -10, 118, 35); // длинный покатый склон вправо-вниз
// ctx.bezierCurveTo(155, 68, 120, 92, 85, 78); // закруглённый нижний правый край
ctx.bezierCurveTo(40, 62, -10, 50, -55, 45); // плавная нижняя дуга
ctx.bezierCurveTo(-105, 8, -120, -15, -125, -45); // возврат к левому краю
ctx.closePath();
ctx.fill();
ctx.restore();


         ctx.lineWidth = 45;
         ctx.lineCap = "round";
         ctx.lineJoin = "round";
         ctx.strokeStyle = "#E1F599";
         ctx.beginPath();
         ctx.moveTo(canvas.width * 0.76, canvas.height * 0.80);
         ctx.lineTo(canvas.width * 0.88, canvas.height * 0.77);
         ctx.lineTo(canvas.width * 0.79, canvas.height * 0.86);
         ctx.lineTo(canvas.width * 0.90, canvas.height * 0.85);
         ctx.stroke();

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

        const handleResize = () => {
            const rect = canvas.parentElement.getBoundingClientRect();
            if (!rect.width || !rect.height) return;

            // Сохраняем текущий канвас со стёртыми местами
            const temp = document.createElement("canvas");
            temp.width = canvas.width;
            temp.height = canvas.height;
            temp.getContext("2d").drawImage(canvas, 0, 0);

            // Обновляем размер под новое окно
            canvas.width = rect.width;
            canvas.height = rect.height;

            // Возвращаем картинку и снова включаем ластик
            ctx.globalCompositeOperation = "source-over";
            ctx.drawImage(temp, 0, 0, canvas.width, canvas.height);

            ctx.globalCompositeOperation = "destination-out";
            ctx.lineWidth = 45;
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
        };

        window.addEventListener("resize", handleResize);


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
            window.removeEventListener("resize", handleResize);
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
                       
                        <div className="option_cont option_first_cont">
                            <div className="option_number">/</div>
                            <div className="optioncss option_first">Минус 30% при первом посещенеии, а так же одна микро-зона в подарок.</div>
                       </div>
                        <div className="option_cont option_game_cont">
                            <div className="option_number">/</div>
                            <div className="optioncss option_game">Промокод из игры дает дополнительную скидку и может суммироваться с другими бонусами. Можно использовать один раз.</div>
                        </div>
                        <div className="option_cont option_friend_cont">
                            <div className="option_number">/</div>
                            <div className="optioncss option_frined">Баллы за друга - когда по вашему приглашению к нам приходит ваш друг или подруга, мы открываем для вас бонусный счет, на который зачисляется 10% с каждого чека друга. Вы можете оплачивать баллами до 70% своего чека.</div>
                        </div>
                        <div className="option_cont option_complex_cont">
                            <div className="option_number">/</div>
                            <div className="optioncss option_complex">Выгодные предложения на комплексы из нескольких зон.</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="game_cont">
                <div className="game_decor"></div>
                <div className="game_decor2"></div>
                <div className="game_desc_cont">
                   <div className="game_description">где-то здесь спрятан промокод...</div>
                   <div className="errase">потрите</div>
                </div>
                <div className="secret_prize" style={{ position: "absolute", top: pos.top, left: pos.left }}>
                    Epil10
                </div>
                <canvas ref={canvasRef} className="game"></canvas>
            </div>

        </div>
    )
}