// RestaurantsCard.tsx
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Star, Phone, Pin } from "lucide-react"
import type { RestaurantType } from "@/pages/HomePage"
import { Link } from "react-router-dom"

export function RestaurantsCard({restaurant}: {restaurant: RestaurantType}) {
  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0">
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
