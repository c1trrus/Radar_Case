import { useState, useEffect, useCallback } from 'react';

export const useCounter = () => {
  const [count, setCount] = useState<number>(0);

  // Функция для запроса случайного числа с API
  const fetchRandomNumber = async () => {
    try {
      const response = await fetch('https://www.random.org/integers/?num=1&min=-50&max=50&col=1&base=10&format=plain&rnd=new');
      const data = await response.text();
      // API возвращает строку, преобразуем в число
      const randomNum = parseInt(data.trim(), 10);
      if (!isNaN(randomNum)) {
        setCount(randomNum);
      }
    } catch (error) {
      console.error('Ошибка при получении случайного числа:', error);
    }
  };

  // При первой загрузке страницы запрашиваем случайное число (вместо 0)
  useEffect(() => {
    fetchRandomNumber();
  }, []);

  const inc = () => setCount((prev) => prev + 1);
  const dec = () => setCount((prev) => prev - 1);
  const rnd = () => fetchRandomNumber();
  const reset = () => setCount(0);

  return {
    count,
    inc,
    dec,
    rnd,
    reset,
  };
};