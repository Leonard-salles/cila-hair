import { useContext, createContext, type ReactNode } from "react";

const AuthContext = createContext<any>(null)

interface AuthProviderProps {
    children: ReactNode; 
    value: any;
}

export  function AuthProvider({ children, value }: AuthProviderProps){
    return <AuthContext.Provider value={value} >{ children } </AuthContext.Provider>
}

export function useAuthValue(){
    return useContext(AuthContext)
}