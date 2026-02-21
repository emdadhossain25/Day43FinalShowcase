import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  Linking,
  TouchableOpacity,
} from "react-native";

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>👨‍💻 About Me</Text>

        {/* Bio */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Emdad Hossain</Text>
          <Text style={styles.cardText}>
            Full Stack Developer transitioning to AI/ML Engineering
            {"\n\n"}• 15 years software engineering{"\n"}• 100 Days of Code
            challenge{"\n"}• Built 20+ projects in 43 days{"\n"}• React Native:
            7-day crash course{"\n\n"}
            From Android native to cross-platform React Native! 🚀
          </Text>
        </View>

        {/* Journey */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🗓️ 7-Day Journey</Text>
          <Text style={styles.cardText}>
            <Text style={styles.bold}>Day 37:</Text> Setup, first app{"\n"}
            <Text style={styles.bold}>Day 38:</Text> Components & styling{"\n"}
            <Text style={styles.bold}>Day 39:</Text> Navigation{"\n"}
            <Text style={styles.bold}>Day 40:</Text> State management{"\n"}
            <Text style={styles.bold}>Day 41:</Text> API integration{"\n"}
            <Text style={styles.bold}>Day 42:</Text> Native features{"\n"}
            <Text style={styles.bold}>Day 43:</Text> Deploy & portfolio! ✅
          </Text>
        </View>

        {/* Skills */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🛠️ Skills Gained</Text>
          <View style={styles.skillsGrid}>
            {[
              "React Native",
              "Expo",
              "Navigation",
              "Context API",
              "AsyncStorage",
              "REST APIs",
              "Axios",
              "Flexbox",
              "Hooks",
              "Components",
              "Camera",
              "Location",
            ].map((skill, i) => (
              <View key={i} style={styles.skillBadge}>
                <Text style={styles.skillText}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Links */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🔗 Connect</Text>

          <TouchableOpacity
            style={styles.linkButton}
            onPress={() => Linking.openURL("https://github.com/emdadhossain25")}
          >
            <Text style={styles.linkText}>💻 GitHub</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.linkButton}
            onPress={() =>
              Linking.openURL("https://linkedin.com/in/emdadhossain")
            }
          >
            <Text style={styles.linkText}>💼 LinkedIn</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.linkButton}
            onPress={() =>
              Linking.openURL(
                "https://emdadhossain25.github.io/emdad-portfolio",
              )
            }
          >
            <Text style={styles.linkText}>🌐 Portfolio</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  content: {
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 24,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 12,
  },
  cardText: {
    fontSize: 15,
    color: "#666",
    lineHeight: 24,
  },
  bold: {
    fontWeight: "bold",
    color: "#333",
  },
  skillsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  skillBadge: {
    backgroundColor: "#E8F4FF",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  skillText: {
    color: "#007AFF",
    fontSize: 13,
    fontWeight: "600",
  },
  linkButton: {
    backgroundColor: "#007AFF",
    padding: 16,
    borderRadius: 12,
    marginTop: 12,
  },
  linkText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});
