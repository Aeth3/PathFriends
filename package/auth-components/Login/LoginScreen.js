import React, { useState } from "react"
import { useLoginController } from "./controllers/LoginController"
import SignIn from "../../components/ui/SignIn"



export default function LoginScreen() {
    const { handleLogin, handleSignUp, modalInfo, handleConfirm } = useLoginController()
    return <SignIn handleLogin={handleLogin} handleSignUp={handleSignUp} modalInfo={modalInfo} handleConfirm={handleConfirm} />
}


