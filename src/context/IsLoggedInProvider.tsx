import { useState } from 'react'
import IsLoggedIn from './IsLoggedIn'

export default function IsLoggedInProvider({ children }: { children: React.ReactNode }) {
    
    const [isLoggedIn, setIsLoggedIn] = useState(
        !!localStorage.getItem('token')
    )
    
    return (
        <IsLoggedIn.Provider value={{ isLoggedIn, setIsLoggedIn }}>
            {children}
        </IsLoggedIn.Provider>
    )
}