import { useEffect, useState } from "react"

export function Navigation(){
    const [isMobile, setIsMobile] = useState(window.innerWidth < 600)

    useEffect(()=>{
        const handleResize = () => setIsMobile(window.innerWidth < 600)
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize',handleResize)
    }, [])

    return(
        <>
            { isMobile ? 
            <div className="navigation_cont">
                <a href="#zapis" className="nav go">запись</a>
                <div className="mob_navigation_second">
                   <div className="nav contact">услуги</div>
                   <a href="#loalty" className="nav services">лояльность</a>
                   <div className="nav price">прайс</div>
                </div>
            </div> :
            <div className="navigation_cont">
                <a href="#zapis" className="nav go">запись</a>
                <div className="nav contact">услуги</div>
                <a href="#loalty" className="nav services">лояльность</a>
                <div className="nav price">прайс</div>
            </div> 
            }
        </>
    )
}