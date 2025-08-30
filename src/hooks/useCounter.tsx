import { useState } from "react"

export const useCounter = () => {
    const [counter, setCounter] = useState(1)
    const increment = () => {
        // setTimeout(() => {
            setCounter(counter + 1)
        // }, 500)
    }

    const decrement = () => {
        if (counter <= 1) return
        setCounter(counter - 1)
    }


  return {
    //properties
    counter,

    //methods
    increment,
    decrement
  }
}
