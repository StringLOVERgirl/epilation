import { useEffect } from "react"
import { useInView } from "./observer"

export function Loalty (){


    const [ref, isInView] = useInView(0.1)

    const [ref2, isInView2] = useInView(0.1)

    const [ref3, isInView3] = useInView(0.1)

    const [ref4, isInView4] = useInView(0.1)


    useEffect(()=>{

    },[])

    return(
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
               
                <div className="option_cont option_first_cont" ref={ref}>
                    <div className="slash_cont">
                       <div className={`option_number ${isInView?'show_loalty':''}`}>/</div>
                    </div>
                    <div className={`optioncss option_first ${isInView2?'show_loalty':''}`}>Минус 30% при первом посещенеии, а так же одна микро-зона в подарок.</div>
               </div>
                <div className="option_cont option_game_cont" ref={ref2}>
                    <div className="slash_cont">
                        <div className={`option_number ${isInView2?'show_loalty':''}`}>/</div>
                    </div>
                    <div className={`optioncss option_game ${isInView2?'show_loalty':''}`}>Промокод из игры дает дополнительную скидку и может суммироваться с другими бонусами. Можно использовать один раз.</div>
                </div>
                <div className="option_cont option_friend_cont" ref={ref3}>
                     <div className="slash_cont">
                        <div className={`option_number ${isInView3?'show_loalty':''}`}>/</div>
                    </div>
                    <div className={`optioncss option_frine ${isInView3?'show_loalty':''}`}>Баллы за друга - когда по вашему приглашению к нам приходит ваш друг или подруга, мы открываем для вас бонусный счет, на который зачисляется 10% с каждого чека друга. Вы можете оплачивать баллами до 70% своего чека.</div>
                </div>
                <div className="option_cont option_complex_cont" ref={ref4}>
                     <div className="slash_cont">
                        <div className={`option_number ${isInView4?'show_loalty':''}`}>/</div>
                    </div>
                    <div className={`optioncss option_complex ${isInView4?'show_loalty':''}`}>Выгодные предложения на комплексы из нескольких зон.</div>
                </div>
            </div>
        </div>
    </div>
    )
}