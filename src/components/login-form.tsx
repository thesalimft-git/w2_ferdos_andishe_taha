import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import axios from 'axios'

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  function handleLogin(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault() 
    console.log(username, password);
    
    setLoading(true)
    setError('')

    // get, post, put, delete
    axios.post('https://apionlinemenu.salicode.ir/api/v1/login/', {
      username: username,
      password: password
    })

      .then(response => {
          console.log(response.data);
          localStorage.setItem('token', `Token ${response.data.token}`);
          setLoading(false)
      })
      .catch(error => {
          console.error(error);
          setLoading(false)
          setError(error)
      });

  }

  

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="text"
                  placeholder="m@example.com"
                  required
                  onChange={(event)=>{setUsername(event.target.value)}}
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <Input 
                id="password" 
                type="password" 
                onChange={(event)=>{setPassword(event.target.value)}}
                required />
              </Field>
              <Field>
                <Button 
                type="submit" 
                onClick={(event)=>{handleLogin(event)}}
                disabled = {loading}
                >
                  {loading ? 'loading ...'  : 'Login'}
                </Button>
                <Button variant="outline" type="button">
                  Login with Google
                </Button>
                <FieldDescription className="text-center">
                  Don&apos;t have an account? <a href="#">Sign up</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
