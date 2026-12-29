import { useEffect, useState } from "react"
import { useInView } from "./observer"

export function Footer(){


    let width = window.innerWidth
    let height = window.innerHeight

    const [ref, isInView] = useInView(0.6)

    const [isMobile2, setIsMobile2] = useState(window.innerWidth < 600)

    useEffect(()=>{
        const handleResize = () => setIsMobile2(window.innerWidth < 600)
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize',handleResize)
    }, [])
   

    return (
        <footer id="zapis">
        <div className="footer_gradient"></div>
        <div className="footer_bg"></div>

        <div className="home">
            <a href="#up" className="home_text">вверх</a>
        </div>
        <div className="footer_alt" ref={ref}>
            <div className="zapi_cont">
                <div className="window">
                    <div className="zapis_">Записаться</div>
                </div>
                <div className="tg_btn">
                        <div className="tg">TG</div>
                </div>     
            </div>
            <div className={`ftr_right_column ${isInView?'showText':''}`}>
        
                   <div className="ftr_column column_main">Индивидуальный подход</div>
                   <div className="ftr_column column_bottom">Деликатный сервис</div>
                  <div className="ftr_column column_moscow">Москва</div>
                  <div className="ft_text_right2">
                      {/* <div className="ft_left_bottom"></div> */}
                      {/* <div className="ft_left_top">сделай шаг{width}/{height}</div> */}
                      <div className="ft_left_top">сделай шаг</div>
                      <div className="ft_left_bottom"></div>
                 </div>
                 {isMobile2?'':<div className="subway_cont">
                    {/* <div className="subway_decor">`</div> */}
                    <div className="subway_text">м. Курская</div>
                    
                 </div>}
            </div>
            
        </div>
        {/* <div className="zapi_cont">
                <div className="window">
                    <div className="zapis_">Записаться</div>
                </div>
                <div className="tg_btn">
                        <div className="tg">TG</div>
                </div>
        </div> */}
        {/* <div className="ftr_right_column">
        
            <div className="ftr_column column_main">Индивидуальный подход</div>
            <div className="ftr_column column_bottom">Деликатный сервис</div>
            <div className="ftr_column column_moscow">Москва</div>
        
        </div> */}
        <div className="footer_pro">PRO Studio</div>
        <div className={`ft_text_cont`}>
            
            <div className={`ft_text_left ${isInView?'showText':''}`}>
                <div className="ft_top">ваш комфорт на первом месте</div>
                <div className="ft_middle">Самый желаемый комплимент для нас - видеть вас снова!</div>
                <div className="ft_bottom">уважаем ваш код идентичности</div>
            </div>
            <div className="ft_text_right">
                <div className="ft_left_top">сделай шаг</div>
                <div className="ft_left_bottom"></div>
            </div>
            <div className="subway_cont subway_cont_2">
                    {/* <div className="subway_decor">`</div> */}
                    <div  className="subway_text">м. Курская</div>
                    
            </div>
        </div>
        <div className="copy copy_ftr">© 2026 PRO Studio. Design by Meg. All rights reserved.</div>
    </footer>
    )
}