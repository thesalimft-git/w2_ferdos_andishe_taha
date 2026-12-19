// RestaurantsCard.tsx
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Star, Phone, Pin } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import type { RestaurantType } from "@/services/types";

export function RestaurantsCard({restaurant}: {restaurant: RestaurantType}) {
  const navigate = useNavigate()

  function navigateRestaurantMenu() {
    navigate(`/product-list/${restaurant.id}`);
  }
  
  return (
    <Card className="relative mx-auto w-full pt-0" onClick={()=>{ navigateRestaurantMenu() }}>
      <div className="absolute inset-0 z-30 aspect-video" />
      <img
        src="https://avatar.vercel.sh/shadcn1"
        alt="Event cover"
        className="relative z-20 aspect-video w-full object-cover"
      />
      <CardHeader>
        <CardAction>
          <Badge variant="secondary">
            {Array.from({ length: Math.round(restaurant.rank) }, (_, i) => (
              <Star key={i} />
            ))}
            {restaurant.rank}
          </Badge>
        </CardAction>
        <CardTitle>
            {restaurant.label}
        </CardTitle>
        <CardDescription className="flex items-center gap-2 text-xs">
          <Phone size={14}/>
          {restaurant.phone}
        </CardDescription>
        <CardDescription className="flex items-center gap-2 text-xs">
          <Pin size={14}/>
          {restaurant.address}
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Link 
          className="w-full" 
          to={`/product-list/${restaurant.id}`}
        >
          View Foods
        </Link>
      </CardFooter>
    </Card>
  )
}
