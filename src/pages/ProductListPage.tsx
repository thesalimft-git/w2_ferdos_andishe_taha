import ApiAxiosRequest from "@/services/ApiResponse"
import type { RestaurantMenuType } from "@/services/types"
import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"

export default function ProductListPage() {
  let params = useParams()
  let restaurantId = params['restaurantId']


  const [loading, setLoading] = useState(true)
      const [error, setError] = useState('')
      const [categories, setCategories] = useState<RestaurantMenuType[]>([])
  
      useEffect(() => {
          ApiAxiosRequest(`restaurants/${restaurantId}/menu/`, 'GET')
              .then(response => {
                  setCategories(response.data);
                  setLoading(false);
              })
              .catch(error => {
                  console.log('start')
                  // TODO: how to show error message with axiosResponse
                  console.error(error.toJSON());
                  console.log('end')
                  setError(error);
                  setLoading(false);
              });
      }, [])
     
  
  
      if (loading) {
          return <div>loading ...</div>
      }
      if (error) {
          return <div className="bg-red-500 w-full">ERROR: {error}</div>
      }

  return (
    <div>
      Product List Page of id = {restaurantId}
    </div>
  )
}
