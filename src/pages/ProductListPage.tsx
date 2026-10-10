import { useParams } from "react-router-dom"

export default function ProductListPage() {
  let params = useParams()
  let restaurantId = params['restaurantId']
  


  return (
    <div>
      Product List Page of id = {restaurantId}
      </div>
  )
}
