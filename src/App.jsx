import { useEffect, useState } from 'react'
import './App.css'
import { Up } from './compnents/up'

function App() {

  let [preloader, setpreloader] = useState('')
  let [preloadertext, settext] = useState('')
  let [userAgent, setuseragent] = useState({bottompanel: '', preloader: '', copy: '', brand: ''})

  let [count, setCount] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false);


  useEffect(()=>{
    // setTimeout(()=>{setpreloader('hidepreloader')}, 3000)
    // setTimeout(()=>{settext('showPreloaderText')}, 100)
    // первые 2 были
    // setTimeout(()=>{settext('hideprtext')}, 2800)
    // useEffect(() => {
        const timer = setInterval(()=>{
          let step = Math.floor(Math.random() * (19 - 7 + 1)) + 7
          setCount(prev => {
            const nextCount = prev + step;
    
            // 2. Проверяем: если стало 99 или больше — ставим 99 и останавливаем таймер
            if (nextCount >= 99) {
              clearInterval(timer);
              setpreloader('hidepreloader')
              setIsLoaded(true)
              return 99;
            }
    
            // 3. Иначе обновляем на экране новое значение
            return nextCount;
          });
        },150)

        const ua = navigator.userAgent;
        const isIphone = /iPhone/.test(ua);
        const safari = /^((?!chrome|android).)*safari/i.test(ua)
        const isEdge = /Edg/.test(ua);
        const y = 
        /YaBrowser/i.test(ua) ||
        /YaApp_Android/i.test(ua) ||
        /YaSearchBrowser/i.test(ua);
        // const tg = /Telegram/i.test(ua) || (typeof window.Telegram !== "undefined" && !!window.Telegram.WebApp)
// alert(window.Telegra)
        console.log(isIphone || safari)
        // alert(tg,y)
        if (isIphone ){
            setuseragent(prev=>({preloader: 'preloaderiphone', bottompanel: 'bottomiphone', copy: 'copyIphone', brand: 'brandIphone'}))
        } else if (isEdge) {
            setuseragent(prev=>({preloader: 'preloaderiphone', bottompanel: 'bottomalt', copy: 'copyAlt', brand: 'brandIphone'}))
            // return
        } else
         if (y) {
          setuseragent(prev=>({preloader: 'preloaderiphone', bottompanel: 'bottomalt', copy: 'copyY', brand: 'brandIphone'}))
          // return
        } 
        // else if (tg) {
          // setuseragent(prev=>({preloader: 'preloaderiphone', bottompanel: 'bottomalt', copy: 'copyTg', brand: 'brandIphone'}))
        // }
        // setuseragent(_=>({iphone: isIphone, edge: isEdge}))
        // setTimeout(()=> console.log(userAgent), 2000)
    // },[])
       return () => clearInterval(timer)
  },[])

  return (
    <div className="App">
      <div className={`preloaderCont ${preloader}`}>
        <div className="preloadersuqare"></div>
        {/* <div className={`preloader ${userAgent.preloader}`}> */}
          {/* <div className="preloaderline"></div> */}
          {/* <div className="preloadertext">currently developing</div> */}
          <div className={`middleCont ${userAgent.brand}`}>
            {/* <div className="personal">
              <span className={`preloadertext ${preloadertext}`}>privat brand</span>
            </div> */}
            {/* <div className="brand">
              <span className={`preloadertext ${preloadertext}`}>brand</span>
            </div> */}
            <div className="logocont">
               <div className={`logo ${preloadertext}`}></div>
            </div>
        
            {/* <div className="bg"></div> */}
          </div>
          <div className="preloader_precent_cont">
            <div className="preloader_prexent">
              {count}%
            </div>
          </div>
          {/* <div className={`copy ${userAgent.copy}`}>2025© Meg. All rights reserverd. The design is the property of Meg, any use is prohibited.</div> */}
          {/* <div className={`copy ${userAgent.copy}`}>Студия аппаратной эпиляции</div> */}
        </div>
      {/* </div> */}
      <Up userAgent={userAgent} isLoaded={isLoaded}></Up>
    </div>
  )
}

export default App
