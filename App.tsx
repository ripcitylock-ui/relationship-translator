import { useState } from "react";
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";

type Screen = "welcome" | "translator" | "avatar" | "signin";
type ButtonTone = "purple" | "blue" | "orange";

const DESTINATIONS = {
  translator: {
    eyebrow: "YOUR NEXT CHAPTER",
    title: "Relationship Translator",
    body: "This is the entry point for the conversation tools in the plan. The translator experience can be connected here as it’s built.",
    note: "Conversation tools aren’t connected yet.",
  },
  avatar: {
    eyebrow: "MEET YOUR GUIDE",
    title: "Create your avatar",
    body: "Avatar Studio will let you shape a guide that feels like yours. The artwork is here; avatar creation isn’t connected yet.",
    note: "Avatar Studio is coming next.",
  },
  signin: {
    eyebrow: "WELCOME BACK",
    title: "Sign in",
    body: "Your account sign-in will live here. An authentication provider needs to be connected before this screen can access an account.",
    note: "Sign-in isn’t connected yet.",
  },
};

function ActionButton({
  label,
  icon,
  tone,
  onPress,
}: {
  label: string;
  icon: string;
  tone: ButtonTone;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.actionButton,
        styles[`${tone}Button`],
        pressed && styles.buttonPressed,
      ]}
    >
      <Text style={styles.buttonIcon}>{icon}</Text>
      <Text style={styles.actionButtonText}>{label}</Text>
      <Text style={styles.actionArrow}>›</Text>
    </Pressable>
  );
}

function WelcomeArtwork() {
  return (
    <View style={styles.artworkFrame}>
      <Image
        accessibilityLabel="Ava, Relationship Translator's guide, in Portland"
        resizeMode="cover"
        source={require("./assets/ava-welcome.jpg")}
        style={styles.artwork}
      />
      <View style={styles.artworkTag}>
        <View style={styles.artworkDot} />
        <Text style={styles.artworkTagText}>MEET AVA</Text>
      </View>
    </View>
  );
}

function EntryScreen({
  screen,
  onBack,
}: {
  screen: Exclude<Screen, "welcome">;
  onBack: () => void;
}) {
  const content = DESTINATIONS[screen];

  return (
    <ScrollView
      contentContainerStyle={styles.entryScroll}
      showsVerticalScrollIndicator={false}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Back to welcome"
        onPress={onBack}
        style={({ pressed }) => [styles.backButton, pressed && styles.buttonPressed]}
      >
        <Text style={styles.backArrow}>‹</Text>
        <Text style={styles.backLabel}>WELCOME</Text>
      </Pressable>
      <View style={styles.entryArtwork}>
        <Image
          accessibilityLabel="Ava, your guide"
          resizeMode="cover"
          source={require("./assets/ava-welcome.jpg")}
          style={styles.entryImage}
        />
      </View>
      <Text style={styles.eyebrow}>{content.eyebrow}</Text>
      <Text style={styles.entryTitle}>{content.title}</Text>
      <Text style={styles.entryBody}>{content.body}</Text>
      <View style={styles.statusNote}>
        <View style={styles.statusDot} />
        <Text style={styles.statusText}>{content.note}</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={onBack}
        style={({ pressed }) => [styles.backHomeButton, pressed && styles.buttonPressed]}
      >
        <Text style={styles.backHomeText}>Back to welcome</Text>
        <Text style={styles.actionArrow}>›</Text>
      </Pressable>
    </ScrollView>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const { width } = useWindowDimensions();
  const compact = width < 375;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      {screen === "welcome" ? (
        <ScrollView
          contentContainerStyle={[styles.welcomeScroll, compact && styles.compactScroll]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View style={styles.logoMark}>
              <Text style={styles.logoSymbol}>∞</Text>
              <View style={styles.logoBlueAccent} />
            </View>
            <View>
              <Text style={styles.brandName}>Relationship</Text>
              <Text style={styles.brandScript}>Translator</Text>
            </View>
          </View>

          <View style={styles.locationLine}>
            <View style={styles.locationRule} />
            <Text style={styles.locationText}>BUILT IN PORTLAND, OREGON</Text>
            <View style={styles.locationRule} />
          </View>

          <WelcomeArtwork />

          <View style={styles.welcomeCard}>
            <Text style={styles.greetingTitle}>
              Hello, and welcome to{"\n"}Relationship Translator.
            </Text>
            <Text style={styles.greetingBody}>
              Whether you’re navigating friendships, dating, family relationships, or
              difficult conversations, I’m here to help.
            </Text>
            <Text style={styles.heartDivider}>♡</Text>
          </View>

          <View style={styles.actions}>
            <ActionButton
              icon="▶"
              label="Enter Relationship Translator"
              onPress={() => setScreen("translator")}
              tone="purple"
            />
            <ActionButton
              icon="●"
              label="Create My Avatar"
              onPress={() => setScreen("avatar")}
              tone="blue"
            />
            <ActionButton
              icon="▣"
              label="Sign In"
              onPress={() => setScreen("signin")}
              tone="orange"
            />
          </View>

          <Text style={styles.footer}>A SPACE TO LISTEN, LEARN, AND BEGIN AGAIN.</Text>
        </ScrollView>
      ) : (
        <EntryScreen screen={screen} onBack={() => setScreen("welcome")} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#100B2B",
  },
  welcomeScroll: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 30,
    alignSelf: "center",
    width: "100%",
    maxWidth: 520,
  },
  compactScroll: {
    paddingHorizontal: 18,
  },
  header: {
    minHeight: 66,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  logoMark: {
    width: 52,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  logoSymbol: {
    color: "#E33BFC",
    fontSize: 53,
    fontWeight: "500",
    lineHeight: 56,
    textShadowColor: "#B21FFF",
    textShadowRadius: 12,
  },
  logoBlueAccent: {
    position: "absolute",
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#32D9FF",
    right: 3,
    top: 10,
    shadowColor: "#32D9FF",
    shadowRadius: 8,
    shadowOpacity: 1,
  },
  brandName: {
    color: "#FBF7FF",
    fontSize: 21,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  brandScript: {
    color: "#EB53FA",
    fontSize: 24,
    fontStyle: "italic",
    fontWeight: "600",
    lineHeight: 28,
    textShadowColor: "#AD1DF6",
    textShadowRadius: 10,
  },
  locationLine: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 5,
    marginBottom: 13,
  },
  locationRule: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(228, 86, 255, 0.55)",
  },
  locationText: {
    color: "#F1E9FF",
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1.25,
  },
  artworkFrame: {
    width: "100%",
    aspectRatio: 0.92,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "rgba(217, 72, 255, 0.78)",
    overflow: "hidden",
    backgroundColor: "#231044",
    shadowColor: "#C329FF",
    shadowRadius: 15,
    shadowOpacity: 0.38,
    elevation: 8,
  },
  artwork: {
    width: "100%",
    height: "100%",
  },
  artworkTag: {
    position: "absolute",
    top: 12,
    right: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: "rgba(22, 9, 55, 0.82)",
    borderWidth: 1,
    borderColor: "rgba(231, 82, 250, 0.7)",
  },
  artworkDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#53E7FF",
  },
  artworkTagText: {
    color: "#FFFFFF",
    fontSize: 8,
    fontWeight: "700",
    letterSpacing: 1.25,
  },
  welcomeCard: {
    marginTop: 15,
    paddingHorizontal: 17,
    paddingTop: 16,
    paddingBottom: 11,
    borderRadius: 18,
    backgroundColor: "rgba(35, 18, 83, 0.96)",
    borderWidth: 1,
    borderColor: "rgba(205, 76, 255, 0.85)",
    shadowColor: "#A622FF",
    shadowRadius: 12,
    shadowOpacity: 0.24,
  },
  greetingTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
    lineHeight: 24,
    textAlign: "center",
  },
  greetingBody: {
    color: "#F2EDFF",
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
    textAlign: "center",
  },
  heartDivider: {
    color: "#FFFFFF",
    fontSize: 27,
    lineHeight: 32,
    textAlign: "center",
    textShadowColor: "#E441FF",
    textShadowRadius: 9,
    marginTop: 4,
  },
  actions: {
    marginTop: 12,
    gap: 9,
  },
  actionButton: {
    minHeight: 58,
    borderRadius: 30,
    paddingHorizontal: 17,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
  },
  purpleButton: {
    backgroundColor: "#8E1BE8",
    borderColor: "#E46BFF",
    shadowColor: "#B218FF",
    shadowRadius: 11,
    shadowOpacity: 0.5,
    elevation: 7,
  },
  blueButton: {
    backgroundColor: "#0868E8",
    borderColor: "#64C5FF",
    shadowColor: "#087BFF",
    shadowRadius: 10,
    shadowOpacity: 0.42,
    elevation: 6,
  },
  orangeButton: {
    backgroundColor: "#F39B08",
    borderColor: "#FFD166",
    shadowColor: "#FF9D12",
    shadowRadius: 10,
    shadowOpacity: 0.4,
    elevation: 6,
  },
  buttonPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.99 }],
  },
  buttonIcon: {
    width: 40,
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginRight: 10,
    textShadowColor: "rgba(255,255,255,0.65)",
    textShadowRadius: 7,
  },
  actionButtonText: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  actionArrow: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "300",
    lineHeight: 34,
    marginLeft: 8,
  },
  footer: {
    color: "#A8A0C2",
    fontSize: 8,
    letterSpacing: 1.4,
    textAlign: "center",
    marginTop: 20,
  },
  entryScroll: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 32,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    width: "100%",
    maxWidth: 520,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    minHeight: 44,
  },
  backArrow: {
    color: "#E54CF8",
    fontSize: 30,
    marginRight: 7,
  },
  backLabel: {
    color: "#DAD2F0",
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1.7,
  },
  entryArtwork: {
    width: 180,
    height: 230,
    marginTop: 24,
    marginBottom: 26,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#D644FF",
    overflow: "hidden",
  },
  entryImage: {
    width: "100%",
    height: "100%",
  },
  eyebrow: {
    color: "#EA68FA",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.9,
  },
  entryTitle: {
    color: "#FBF7FF",
    fontSize: 29,
    fontWeight: "700",
    letterSpacing: -0.5,
    textAlign: "center",
    marginTop: 12,
  },
  entryBody: {
    maxWidth: 390,
    color: "#D2CBE4",
    fontSize: 15,
    lineHeight: 23,
    textAlign: "center",
    marginTop: 12,
  },
  statusNote: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 24,
    marginBottom: 20,
    paddingVertical: 11,
    paddingHorizontal: 13,
    borderRadius: 12,
    backgroundColor: "#211744",
    borderWidth: 1,
    borderColor: "rgba(205, 76, 255, 0.42)",
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#FFB01F",
    marginRight: 9,
  },
  statusText: {
    color: "#EEE8FA",
    fontSize: 12,
  },
  backHomeButton: {
    width: "100%",
    minHeight: 54,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "#8C42D8",
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#211744",
  },
  backHomeText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
});
