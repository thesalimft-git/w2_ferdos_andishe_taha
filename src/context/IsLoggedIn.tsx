import { createContext } from 'react'

type IsLoggedInType = {
    isLoggedIn: boolean,
    setIsLoggedIn: (value: boolean) => void
}

const IsLoggedIn = createContext<IsLoggedInType>({
    isLoggedIn: false,
    setIsLoggedIn: () => {},
})

export default IsLoggedIn