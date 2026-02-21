import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";

const PROJECTS = [
  {
    id: "1",
    title: "Day 37: React Native Setup",
    desc: "First app, hot reload, components",
    color: "#FF6B6B",
    emoji: "🚀",
  },
  {
    id: "2",
    title: "Day 38: Core Components",
    desc: "Flexbox, styling, custom components",
    color: "#4ECDC4",
    emoji: "🎨",
  },
  {
    id: "3",
    title: "Day 39: Navigation",
    desc: "Stack & Tab navigation",
    color: "#45B7D1",
    emoji: "🗺️",
  },
  {
    id: "4",
    title: "Day 40: State Management",
    desc: "Context API, shopping cart",
    color: "#96CEB4",
    emoji: "⚡",
  },
  {
    id: "5",
    title: "Day 41: API Integration",
    desc: "Weather, News, ML models",
    color: "#DDA0DD",
    emoji: "🌐",
  },
  {
    id: "6",
    title: "Day 42: Native Features",
    desc: "Camera, Location, Storage",
    color: "#FFB6C1",
    emoji: "📱",
  },
];

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Hello! 👋</Text>
          <Text style={styles.name}>Emdad Hossain</Text>
          <Text style={styles.subtitle}>
            React Native Developer | 7-Day Crash Course
          </Text>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statNum}>7</Text>
            <Text style={styles.statLabel}>Days</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNum}>6</Text>
            <Text style={styles.statLabel}>Apps</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNum}>100%</Text>
            <Text style={styles.statLabel}>Complete</Text>
          </View>
        </View>

        {/* Projects */}
        <Text style={styles.sectionTitle}>📚 What I Built</Text>

        {PROJECTS.map((project) => (
          <TouchableOpacity
            key={project.id}
            style={[styles.card, { backgroundColor: project.color }]}
            onPress={() => navigation.navigate("Project", { project })}
          >
            <Text style={styles.cardEmoji}>{project.emoji}</Text>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{project.title}</Text>
              <Text style={styles.cardDesc}>{project.desc}</Text>
            </View>
            <Text style={styles.cardArrow}>›</Text>
          </TouchableOpacity>
        ))}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            🔥 From zero to React Native in 7 days!
          </Text>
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
  },
  header: {
    marginTop: 20,
    marginBottom: 30,
  },
  greeting: {
    fontSize: 16,
    color: "#888",
    marginBottom: 4,
  },
  name: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
  },
  statsRow: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  stat: {
    flex: 1,
    alignItems: "center",
  },
  statNum: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#007AFF",
  },
  statLabel: {
    fontSize: 12,
    color: "#888",
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 16,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  cardEmoji: {
    fontSize: 36,
    marginRight: 16,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 13,
    color: "rgba(255,255,255,0.9)",
  },
  cardArrow: {
    fontSize: 28,
    color: "#fff",
  },
  footer: {
    marginTop: 40,
    marginBottom: 40,
    alignItems: "center",
  },
  footerText: {
    fontSize: 16,
    color: "#888",
    textAlign: "center",
  },
});
