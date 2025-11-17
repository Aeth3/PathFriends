import { useEffect, useState } from "react"
import { clearSession, getSession, saveSession } from "../services/storageService"
import { supabase } from "../lib/supabase"
import { signout } from "../services/authService"
import { useGlobal } from "../context/context"

export const useAuth = () => {
    const { setAuth, setLoading } = useGlobal()

    // 🔄 Listen for token rotation and update stored session
    useEffect(() => {
        const { data: subscription } = supabase.auth.onAuthStateChange(
            async (event, session) => {
                // Save new session when access/refresh tokens rotate
                if (session) {
                    await saveSession({
                        access_token: session.access_token,
                        refresh_token: session.refresh_token,
                        user: session.user,
                    })

                    setAuth(session.user)
                } else {
                    await clearSession()
                    setAuth(null)
                }
            }
        )

        return () => subscription.subscription.unsubscribe()
    }, [])


    // 🔐 Login function
    const login = async (email, password) => {
        try {
            setLoading(true)
            const { data, error } = await supabase.auth.signInWithPassword({ email, password })

            if (error) throw error
            if (!data?.user) throw new Error("No user returned from Supabase")

            // Save session
            await saveSession({
                access_token: data.session.access_token,
                refresh_token: data.session.refresh_token,
                user: data.user,
            })

            setAuth(data.user)
            return { success: true }
        } catch (error) {
            console.error("Login failed:", error.message)
            return { success: false, error: error.message }
        } finally {
            setLoading(false)
        }
    }

    // 🚪 Logout function
    const logout = async () => {
        try {
            setLoading(true)
            const { error } = await signout()
            if (error) throw error

            await clearSession()
            setAuth(null)
        } catch (error) {
            console.error("Logout failed:", error.message)
        } finally {
            setLoading(false)
        }
    }

    return {
        login,        // login(email, password)
        logout,       // logout()
    }
}
