import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";

const PROJECT_DETAILS = {
  1: {
    learnings: [
      "Expo setup",
      "Hot reload",
      "Basic components",
      "useState hook",
    ],
    tech: ["React Native", "Expo", "JavaScript"],
  },
  2: {
    learnings: [
      "Flexbox layouts",
      "StyleSheet API",
      "Custom components",
      "FlatList",
    ],
    tech: ["Flexbox", "ScrollView", "Props"],
  },
  3: {
    learnings: [
      "Stack navigation",
      "Tab navigation",
      "Passing data",
      "Navigation hooks",
    ],
    tech: ["React Navigation", "Stack Navigator", "Tab Navigator"],
  },
  4: {
    learnings: [
      "Context API",
      "Global state",
      "Shopping cart logic",
      "AsyncStorage",
    ],
    tech: ["Context", "useContext", "AsyncStorage"],
  },
  5: {
    learnings: ["REST APIs", "Axios", "Loading states", "Error handling"],
    tech: ["Fetch API", "Axios", "useEffect"],
  },
  6: {
    learnings: [
      "Camera access",
      "Location services",
      "Permissions",
      "Device features",
    ],
    tech: ["Expo Camera", "Expo Location", "Image Picker"],
  },
};

export default function ProjectDetailScreen({ route, navigation }) {
  const { project } = route.params;
  const details = PROJECT_DETAILS[project.id];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* Hero */}
        <View style={[styles.hero, { backgroundColor: project.color }]}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.heroEmoji}>{project.emoji}</Text>
          <Text style={styles.heroTitle}>{project.title}</Text>
          <Text style={styles.heroDesc}>{project.desc}</Text>
        </View>

        {/* What I Learned */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💡 What I Learned</Text>
          {details.learnings.map((item, i) => (
            <View key={i} style={styles.listItem}>
              <Text style={styles.bullet}>✓</Text>
              <Text style={styles.listText}>{item}</Text>
            </View>
          ))}
        </View>

        {/* Technologies */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🛠️ Technologies</Text>
          <View style={styles.techRow}>
            {details.tech.map((tech, i) => (
              <View key={i} style={styles.techBadge}>
                <Text style={styles.techText}>{tech}</Text>
              </View>
            ))}
          </View>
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
  hero: {
    padding: 30,
    paddingTop: 20,
    alignItems: "center",
  },
  backButton: {
    alignSelf: "flex-start",
    marginBottom: 20,
  },
  backText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  heroEmoji: {
    fontSize: 80,
    marginBottom: 16,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 8,
  },
  heroDesc: {
    fontSize: 16,
    color: "rgba(255,255,255,0.9)",
    textAlign: "center",
  },
  section: {
    backgroundColor: "#fff",
    padding: 24,
    marginTop: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 16,
  },
  listItem: {
    flexDirection: "row",
    marginBottom: 12,
  },
  bullet: {
    fontSize: 16,
    color: "#34C759",
    marginRight: 12,
    fontWeight: "bold",
  },
  listText: {
    flex: 1,
    fontSize: 16,
    color: "#666",
    lineHeight: 22,
  },
  techRow: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  techBadge: {
    backgroundColor: "#E8F4FF",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  techText: {
    color: "#007AFF",
    fontSize: 14,
    fontWeight: "600",
  },
});
