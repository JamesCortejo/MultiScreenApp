import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from "react-native";

const HomeScreen = ({ navigation, route }) => {
  const { userName, userId, userEmail } = route.params || {};

  // Display name from signup or email from login
  const displayName = userName || userEmail?.split("@")[0] || "User";

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () =>
          navigation.reset({
            index: 0,
            routes: [{ name: "Welcome" }],
          }),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.welcomeTitle}>Welcome to Home</Text>
          <Text style={styles.welcomeMessage}>Hello, {displayName}! 👋</Text>
          {userId && <Text style={styles.userId}>User ID: {userId}</Text>}
        </View>

        {/* Options */}
        <View style={styles.optionsContainer}>
          {/* Profile Button */}
          <TouchableOpacity
            style={[styles.optionCard, styles.profileCard]}
            onPress={() =>
              navigation.navigate("Profile", {
                userName: userName || displayName,
                userId: userId,
              })
            }
          >
            <Text style={styles.optionIcon}>👤</Text>
            <Text style={styles.optionTitle}>View Profile</Text>
            <Text style={styles.optionDescription}>
              See your account information
            </Text>
          </TouchableOpacity>

          {/* Other options can be added here */}
          <TouchableOpacity style={[styles.optionCard, styles.settingsCard]}>
            <Text style={styles.optionIcon}>⚙️</Text>
            <Text style={styles.optionTitle}>Settings</Text>
            <Text style={styles.optionDescription}>
              Configure app preferences
            </Text>
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>

        {/* Quick Navigation */}
        <View style={styles.quickNav}>
          <TouchableOpacity
            style={styles.navButton}
            onPress={() => navigation.navigate("Welcome")}
          >
            <Text style={styles.navButtonText}>Welcome</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.navButton}
            onPress={() => navigation.navigate("Login")}
          >
            <Text style={styles.navButtonText}>Login</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.navButton}
            onPress={() => navigation.navigate("Signup")}
          >
            <Text style={styles.navButtonText}>Signup</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  content: {
    flex: 1,
    padding: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
    paddingVertical: 20,
    backgroundColor: "white",
    borderRadius: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
  },
  welcomeMessage: {
    fontSize: 18,
    color: "#666",
    marginBottom: 5,
  },
  userId: {
    fontSize: 14,
    color: "#888",
  },
  optionsContainer: {
    marginBottom: 30,
  },
  optionCard: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  profileCard: {
    borderLeftWidth: 4,
    borderLeftColor: "#2196F3",
  },
  settingsCard: {
    borderLeftWidth: 4,
    borderLeftColor: "#4CAF50",
  },
  optionIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    marginBottom: 5,
  },
  optionDescription: {
    fontSize: 14,
    color: "#666",
  },
  logoutButton: {
    backgroundColor: "#ff4444",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 20,
  },
  logoutButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  quickNav: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: "auto",
  },
  navButton: {
    backgroundColor: "#e0e0e0",
    padding: 12,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 5,
    alignItems: "center",
  },
  navButtonText: {
    color: "#333",
    fontSize: 14,
    fontWeight: "500",
  },
});

export default HomeScreen;
