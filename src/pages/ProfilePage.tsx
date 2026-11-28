import { useContext, useState, useEffect } from 'react'
import IsLoggedIn from '@/context/IsLoggedIn'
import ApiAxiosRequest from "@/services/ApiResponse"
import { Input } from "@/components/ui/input"

import {
    Field,
    FieldLabel,
} from "@/components/ui/field"


export interface ProfileType {
    username: string;
    first_name: string;
    last_name: string;
    email: string;
    mobile: string;
}



export default function ProfilePage() {
    const [profile, setProfile] = useState<ProfileType | null>(null);

    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const context = useContext(IsLoggedIn)
    console.log(context);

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

    if (loading) {
        return (
            <p>loading </p>
        )
    }

    if (error) {
        return (
            <p>error </p>
        )
    }


    return (
        <div className="container px-10 mt-10">
            {profile &&
                <div className='flex flex-col gap-5'>
                    <Field>
                        <FieldLabel htmlFor="fullname">Fullname</FieldLabel>
                        <Input id="fullname" value={`${profile.first_name} ${profile.last_name}`} />
                    </Field>
                    <Field>
                        <FieldLabel htmlFor="username">Username</FieldLabel>
                        <Input id="username" value={profile.username} />
                    </Field>
                    <Field>
                        <FieldLabel htmlFor="email">Email</FieldLabel>
                        <Input id="email" value={profile.email} />
                    </Field>
                    <Field>
                        <FieldLabel htmlFor="mobile">Mobile</FieldLabel>
                        <Input id="mobile" value={profile.mobile} />
                    </Field>
                </div>
            }
        </div>
    )
}
