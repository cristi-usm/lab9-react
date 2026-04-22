import { useState, useEffect } from "react";

function useLocalStorage(key, initialValue) {
  const [valoare, setValoare] = useState(() => {
    try {
      let item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(valoare));
    } catch {
      console.error("eroare la scriere localStorage");
    }
  }, [key, valoare]);

  function sterge() {
    localStorage.removeItem(key);
    setValoare(initialValue);
  }

  return [valoare, setValoare, sterge];
}

export default useLocalStorage;