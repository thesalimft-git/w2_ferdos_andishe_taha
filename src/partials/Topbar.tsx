import { UserCircle } from "lucide-react"
import { useContext, useState, useEffect } from 'react'
import IsLoggedIn from '@/context/IsLoggedIn'
import ApiAxiosRequest from "@/services/ApiResponse"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { logout } from "@/services/Auth"
import { Spinner } from "@/components/ui/spinner"
import type { ProfileType } from "@/services/types"



export default function Topbar() {
  const [profile, setProfile] = useState<ProfileType>({} as ProfileType)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const { isLoggedIn } = useContext(IsLoggedIn)
  console.log(error);
  




  function perform_logout() {
    logout()
    window.location.href = '/login';    
  }
  


  useEffect(() => {
    ApiAxiosRequest('profile/', 'GET')
      .then(response => {
          setProfile(response.data);
          setLoading(false);
      })
      .catch(error => {
          console.error(error.toJSON());
          setError(error);
          setLoading(false);
      });
    }, [])

  return (
    <div className="fixed top-0 w-full p-4 flex justify-end items-center gap-5">
        {isLoggedIn && 
          <Button variant='destructive' onClick={()=>{perform_logout()}}>
            Logout
          </Button>
        }
        <Link to='/profile' className="flex items-center">
          {loading && 
            <Spinner />
          }
          {profile &&
            <span>
              <span>{profile.first_name} </span>
              <span>{profile.last_name} </span>
            </span>
          }
          <UserCircle className="text-primary" />
        </Link>
    </div>
  )
}
