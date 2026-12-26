

import { useEffect, useRef, useState } from 'react';

export function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    if (ref.current) observer.observe(ref.current);
    // элемент передается в метод обзерве
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isInView];
}


// 1 сначала выполянется это   const [myBlockRef, isVisible] = useInView(0.2)
// 2 потом запускается функция 4которая возвращается реф и стетй


// 3 потом срабатывает стрчока         ref={myBlockRef} 
// и получает. ссылку на элемент 
// 4 потом запускается юс эффект в хуке и там создается обзервер пустой
// 5 потом взывается метод и через него передается элемент котоырй надо отслежэивтаь?