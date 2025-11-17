import { Image, Text } from "react-native";
import Screen from "./layout/Screen";
import Header from "./ui/Header";
import MyDayCarousel from "./ui/MyDayCarousel";
import PostComposer from "./ui/PostComposer";
import SocialFeed from "./ui/SocialFeed";
import SwipeRenderer from "./SwipeRenderer";
import DynamicRenderer from "./DynamicRenderer";
import { MenuBuilder } from "../features/Home/components/MenuBuilder";
import { ProfileCapsuleBuilder } from "../features/Home/components/ProfileCapsuleBuilder";
import Shortcuts from "./ui/Shortcuts";
import ShortcutGrid from "../features/Home/components/ShortcutGrid";
import YourShorcuts from "../features/Home/components/YourShortcuts";
import Settings from "../features/Home/components/Settings";
import Logout from "../features/Home/components/Logout";
import Reels from "./ui/Reels";


export const componentRegistry = {
    header: (config, maps) => (
        <Header
            title={config.title}
            icons={(config.icons ?? []).map((icon) => ({
                ...icon,
                name: maps?.iconMap?.[icon.name],
                onPress: () => maps?.actionHandlers?.[icon.action]?.(icon),
                size: icon.size,
            }))}
            secondaryIcons={(config.secondaryIcons ?? []).map((icon) => ({
                ...icon,
                name: maps?.secondaryIconsMap?.[icon.name],
                onPress: () => maps?.actionHandlers?.[icon.action]?.(icon),
            }))}
            uri={config.profilePicture}
            handleProfilePress={config.handleProfilePress}
            style={config.headerStyle}
            iconStyle={config.iconStyle}
            isPrimaryVisible={config.isPrimaryVisible}
        />
    ),
    composer: (config) => <PostComposer avatarUri={config.profilePicture} />,
    stories: (config) => <MyDayCarousel stories={config.stories} />,
    feed: (config) => <SocialFeed posts={config.posts} />,
    home: (config) => (config.homeSections.map((item, id) => <DynamicRenderer item={item} config={config} key={id} />)),
    friends: () => <Screen><Text>FRIENDS</Text></Screen>,
    videos: (config) => <Reels data={config.reelsData} />,
    profile: () => <Screen><Text>PROFILE</Text></Screen>,
    notification: () => <Screen><Text>NOTIFICATION</Text></Screen>,
    menu: (config) => MenuBuilder(config),
    swiper: (config, maps) => <SwipeRenderer pages={config.pages} config={{ ...config.config, colors: config.colors, isPrimaryVisible: config.isPrimaryVisible }} iconMap={maps?.iconMap} />,
    profileCapsule: (config) => ProfileCapsuleBuilder(config),
    shortcuts: (config, maps) => <YourShorcuts config={config} actionHandlers={maps.actionHandlers} />,
    grid: (config) => <ShortcutGrid config={config} />,
    settings: (config) => <Settings config={config} />,
    logout: (config) => <Logout config={config} />,

};


