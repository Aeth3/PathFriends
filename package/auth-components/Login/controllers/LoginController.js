
import { useState } from "react";
import { useAuth } from "../../../hooks/useAuth";
import { useNavigation } from "@react-navigation/native";


export const useLoginController = () => {
    const { login } = useAuth();
    const navigation = useNavigation()
    const [modalInfo, setModalInfo] = useState({
        show: false,
        title: "",
        message: "",
        autoNavigate: false,
    });

    const handleLogin = async (formData) => {
        const { email, password } = formData;

        if (!email || !password) {
            setModalInfo({
                show: true,
                title: "Missing Fields",
                message: "Please enter both email and password.",
            });
            return;
        }

        if (!/\S+@\S+\.\S+/.test(email)) {
            setModalInfo({
                show: true,
                title: "Invalid Email",
                message: "Please enter a valid email address.",
            });
            return;
        }

        const response = await login(email, password);

        if (!response.success) {
            setModalInfo({
                show: true,
                title: "Login Failed",
                message: response.error,
            });
        }
    };

    const handleSignUp = () => {
        navigation.navigate("SignUp")
    }

    const handleConfirm = () => setModalInfo({ ...modalInfo, show: false });

    return { handleLogin, modalInfo, handleConfirm, handleSignUp };
};