import { UserCircle } from "lucide-react"
import { useContext } from 'react'
import IsLoggedIn from '@/context/IsLoggedIn'


export default function Topbar() {
  const context = useContext(IsLoggedIn)
  console.log(context);
  
  return (
    <div className="fixed top-0 w-full p-4 flex justify-end">
        <UserCircle className="text-primary" />
    </div>
  )
}
