import React, { useEffect, useRef } from "react"
import {
    Modal,
    View,
    Text,
    TouchableOpacity,
    Animated,
    StyleSheet,
    Dimensions,
    TouchableWithoutFeedback,
} from "react-native"

const { height } = Dimensions.get("window")

export default function CustomModal({
    visible,
    title,
    message,
    onClose,
    onConfirm,
    confirmText = "OK",
    cancelText = "Cancel",
    showCancel = true,
    children,
}) {
    const slideAnim = useRef(new Animated.Value(height)).current
    const fadeAnim = useRef(new Animated.Value(0)).current

    useEffect(() => {
        if (visible) {
            Animated.parallel([
                Animated.timing(slideAnim, {
                    toValue: 0,
                    duration: 250,
                    useNativeDriver: true,
                }),
                Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 200,
                    useNativeDriver: true,
                }),
            ]).start()
        } else {
            Animated.parallel([
                Animated.timing(slideAnim, {
                    toValue: height,
                    duration: 200,
                    useNativeDriver: true,
                }),
                Animated.timing(fadeAnim, {
                    toValue: 0,
                    duration: 150,
                    useNativeDriver: true,
                }),
            ]).start()
        }
    }, [visible])

    return (
        <Modal
            transparent
            visible={visible}
            animationType="none"
            onRequestClose={onClose}
        >
            <Animated.View style={[styles.overlay, { opacity: fadeAnim }]}>
                <TouchableWithoutFeedback onPress={onClose}>
                    <View style={styles.backdrop} />
                </TouchableWithoutFeedback>

                <Animated.View
                    style={[
                        styles.modalContainer,
                        { transform: [{ translateY: slideAnim }] },
                    ]}
                >
                    <View style={styles.modalCard}>
                        {title && <Text style={styles.title}>{title}</Text>}

                        {message ? (
                            <Text style={styles.message}>{message}</Text>
                        ) : (
                            children
                        )}

                        <View style={styles.buttonRow}>
                            {showCancel && (
                                <TouchableOpacity
                                    style={[styles.button, styles.cancelButton]}
                                    onPress={onClose}
                                >
                                    <Text style={[styles.buttonText, { color: "#606770" }]}>
                                        {cancelText}
                                    </Text>
                                </TouchableOpacity>
                            )}
                            <TouchableOpacity
                                style={[styles.button, styles.confirmButton]}
                                onPress={onConfirm}
                            >
                                <Text style={[styles.buttonText, { color: "#1877f2" }]}>
                                    {confirmText}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Animated.View>
            </Animated.View>
        </Modal>
    )
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "flex-end",
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
    },
    modalContainer: {
        flex: 1,
        justifyContent: "flex-end",
    },
    modalCard: {
        backgroundColor: "#fff",
        marginHorizontal: 20,
        marginBottom: 30,
        borderRadius: 12,
        padding: 20,
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 6,
    },
    title: {
        fontSize: 18,
        fontWeight: "700",
        color: "#050505",
        marginBottom: 10,
        textAlign: "center",
    },
    message: {
        fontSize: 15,
        color: "#333",
        textAlign: "center",
        marginBottom: 20,
        lineHeight: 22,
    },
    buttonRow: {
        flexDirection: "row",
        justifyContent: "flex-end",
        borderTopWidth: 1,
        borderTopColor: "#ddd",
        paddingTop: 10,
    },
    button: {
        marginLeft: 15,
    },
    buttonText: {
        fontSize: 16,
        fontWeight: "600",
    },
    cancelButton: {},
    confirmButton: {},
})
