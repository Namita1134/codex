import React, { createContext, useState } from 'react'

export const addbookResponseContext = createContext();
export const editResponseContext = createContext();

function ContextAPI({ children }) {
    const [addresponse, setaddresponse] = useState({})
    const [editResponse, setEditResponse] = useState({})

    return (
        <>
            <editResponseContext.Provider value={{ editResponse, setEditResponse }}>
                <addbookResponseContext.Provider value={{ addresponse, setaddresponse }}>
                    {children}
                </addbookResponseContext.Provider>
            </editResponseContext.Provider>


        </>
    )
}

export default ContextAPI