import { View } from "react-native";
import { useTheme } from "../../theme/Theme";

export default function Screen({ style: customStyle, children }) {
    const { colors } = useTheme()
    return <View style={[{ backgroundColor: colors.background, flex: 1, paddingVertical: 20, }, customStyle]}>{children}</View>;
}

