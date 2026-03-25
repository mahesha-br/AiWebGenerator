'use client'
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useUser } from '@clerk/nextjs';
import { UserDetailContext } from './context/UserDetailContext';
import { OnSaveContext } from './context/OnSaveContext';

function Provider({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {

    const { user, isLoaded, isSignedIn } = useUser();
    const [userDetail, setUserDetail] = useState<any>(null);
    const [onSaveData, setOnSaveData] = useState<any>(null)


    useEffect(() => {
        if (isLoaded && isSignedIn && user) {
            console.log("Provider: User loaded and signed in, checking/creating user...");
            CreateNewUser();
        } else {
            console.log("Provider: User not ready yet. isLoaded:", isLoaded, "isSignedIn:", isSignedIn);
        }
    }, [user, isLoaded, isSignedIn])

    const CreateNewUser = async () => {
        console.log("CreateNewUser: API call started for", user?.primaryEmailAddress?.emailAddress);
        try {
            const result = await axios.post('/api/users', {
                user: user
            })
            console.log("CreateNewUser: API call success", result.data)
            setUserDetail(result.data);
        } catch (error) {
            console.log("Error creating user:", error)
            // If network is suspended, this will catch the error and prevent crash
        }
    }
    return (

        <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>

            <OnSaveContext.Provider value={{ onSaveData, setOnSaveData }}>
                <div>
                    {children}
                </div>
            </OnSaveContext.Provider>

        </UserDetailContext.Provider>
    )
}

export default Provider
