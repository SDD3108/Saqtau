"use client";
import {createContext, useContext, useState} from "react";
const PortalContext=createContext(null);
export const useDoctorPortal=()=>useContext(PortalContext);
export default function DoctorScope({children}) {
 const [container,setContainer]=useState(null);
 return <PortalContext.Provider value={container}><div className="saqtau-doctor" ref={setContainer}>{children}</div></PortalContext.Provider>;
}
