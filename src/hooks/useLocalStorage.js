import { useEffect, useState } from "react";

export default function useLocalStorage (key = "data") {

    const [data, setData] = useState(JSON.parse(localStorage.getItem(key)) || null)

    function get () {
        return data;
    }

    function save (newData) {
        setData(newData)
    }

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(data))
    }, [data])

    return { data, save, get }

}