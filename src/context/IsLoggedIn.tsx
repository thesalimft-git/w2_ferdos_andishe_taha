import { createContext } from 'react'

type IsLoggedInType = {
    isLoggedIn: boolean,
    setIsLoggedIn: (value: boolean) => void
}

const IsLoggedIn = createContext<IsLoggedInType | null>(null)

export default IsLoggedIn