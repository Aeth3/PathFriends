import Screen from "../../components/layout/Screen";
import HomeScreen from "../../features/Home/HomeScreen";

export default function Home({ route }) {
    return <Screen style={{ paddingVertical: route?.params?.paddingTop }}>
        <HomeScreen route={route} />
    </Screen>
}