import { db } from "../firebase/config"

import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile, signOut } from "firebase/auth"
import { useState, useEffect } from "react"

// Definindo as interfaces para os dados de entrada das funções
interface CreateUserData {
    email: string;
    password: string;
    displayName: string;
    isAdmin: boolean
}

interface LoginData {
    email: string;
    password: string;
}

db

export const useAuthentication = () => {
    // Tipando os estados com 'string | null' para o erro e 'boolean' para o load/cancelled
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState<boolean>(false)
    const [cancelled, setCancelled] = useState<boolean>(false)

    const auth = getAuth()

    // Função de verificação para o 'cleanup'
    function checkIfIsCancelled() {
        if (cancelled) {
            return true;
        }
        return false;
    }

    // Função para criar usuário, agora com a tipagem 'CreateUserData'
    const createUser = async (data: CreateUserData) => {

        setLoading(true)
        setError(null)
        try {

            const { user } = await createUserWithEmailAndPassword(auth, data.email, data.password)

            await updateProfile(user, { displayName: data.displayName })
            
            setLoading(false)
            // console.log(user)
            return user
        } catch (error: any) { // Usamos 'any' aqui para lidar com a tipagem dinâmica de erros
            console.error(error.message)
            
            let systemErrorMessage: string = "Ocorreu um erro. Por favor tente mais tarde";

            if (error.code === "auth/weak-password") {
                systemErrorMessage = "A senha deve conter no mínimo 6 caracteres.";
            } else if (error.code === "auth/email-already-in-use") {
                systemErrorMessage = "Usuário com e-mail já cadastrado.";
            } else if (error.code === "auth/invalid-email") {
                systemErrorMessage = "E-mail inválido."
            }

            setError(systemErrorMessage)
            setLoading(false)
        }
    }

    // Função de logout
    const logout = () => {
        // if (checkIfIsCancelled()) return;
        signOut(auth)
    }

    // Função de login, com a tipagem 'LoginData'
    const login = async (data: LoginData) => {
        // if (checkIfIsCancelled()) return;

        setLoading(true)
        setError(null)

        try {
            await signInWithEmailAndPassword(auth, data.email, data.password)
            setLoading(false)
        } catch (error: any) { // 'any' novamente para a tipagem do erro
            let systemErrorMessage: string = "Ocorreu um erro, por favor tente mais tarde";

            if (error.code === "auth/user-not-found") {
                systemErrorMessage = "Usuário não encontrado.";
            } else if (error.code === "auth/wrong-password") {
                systemErrorMessage = "Senha incorreta.";
            } else if (error.code === "auth/invalid-email") {
                systemErrorMessage = "E-mail inválido."
            }

            setError(systemErrorMessage)
            setLoading(false)
        }
    }

    useEffect(() => {
        // Renomeado a função para `setCancelled(true)` para melhor clareza
        return () => setCancelled(true)
    }, [])

    // Retornando os estados e funções com suas devidas tipagens
    return { auth, createUser, error, loading, logout, login }
}