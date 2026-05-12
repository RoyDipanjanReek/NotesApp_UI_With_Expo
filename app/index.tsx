import React, { useState } from "react";
import {
  FlatList,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { StatusBar } from "expo-status-bar";

const themes = {
  light: {
    background: "#FFFFFF",
    card: "#F5F5F5",
    text: "#1A1A1A",
    subtext: "#666666",
    accent: "#6C63FF",
  },

  dark: {
    background: "#121212",
    card: "#1E1E1E",
    text: "#FFFFFF",
    subtext: "#AAAAAA",
    accent: "#9D97FF",
  },
};

const notes = [
  {
    id: 1,
    title: "React Virtual DOM",
    preview:
      "Understanding how React updates the UI efficiently using the Virtual DOM. Learned about the render phase, diffing algorithm, reconciliation process, and optimized rendering techniques used internally by React.",
    timestamp: "2026-05-12 10:30 AM",
  },
  {
    id: 2,
    title: "Expo Mobile App Setup",
    preview:
      "Installed Expo CLI and connected the mobile screen using scrcpy. Explored project setup, Metro bundler, hot reload, debugging tools, and React Native folder structure for faster development workflow.",
    timestamp: "2026-05-11 08:15 PM",
  },
  {
    id: 3,
    title: "Next.js Authentication",
    preview:
      "Implemented authentication using NextAuth and Clerk. Worked with protected routes, middleware, session handling, secure login systems, API authentication flow, and persistent user sessions.",
    timestamp: "2026-05-10 04:45 PM",
  },
  {
    id: 4,
    title: "UI Redesign Ideas",
    preview:
      "Exploring Bento Grid layouts and modern UI concepts for dashboards. Experimenting with card spacing, hover effects, reusable components, responsive layouts, and smooth interaction patterns.",
    timestamp: "2026-05-09 09:20 PM",
  },
  {
    id: 5,
    title: "MongoDB Relationships",
    preview:
      "Studied one-to-one, one-to-many, and many-to-many relationships in MongoDB. Learned how to structure collections efficiently and optimize queries for scalable backend applications.",
    timestamp: "2026-05-08 07:10 PM",
  },
  {
    id: 6,
    title: "React Native Navigation",
    preview:
      "Started learning React Navigation for mobile apps. Explored stack navigation, bottom tabs, nested navigators, route params, and screen transitions for better mobile user experience.",
    timestamp: "2026-05-08 03:40 PM",
  },
  {
    id: 7,
    title: "Weather App Features",
    preview:
      "Added weather forecast cards, temperature details, humidity tracking, and animated icons to the weather app project. Improved API handling and loading state management.",
    timestamp: "2026-05-07 09:00 PM",
  },
  {
    id: 8,
    title: "Tailwind CSS Practice",
    preview:
      "Practiced Tailwind CSS utility classes by redesigning landing page sections. Focused on responsive layouts, spacing systems, gradients, shadows, and reusable design patterns.",
    timestamp: "2026-05-07 01:15 PM",
  },
  {
    id: 9,
    title: "Backend API Testing",
    preview:
      "Tested backend APIs using Postman. Verified authentication endpoints, request validation, response handling, error messages, and CRUD operations for production-ready APIs.",
    timestamp: "2026-05-06 06:50 PM",
  },
  {
    id: 10,
    title: "Portfolio Improvements",
    preview:
      "Updated portfolio website with new animations, better project showcase sections, improved typography, optimized performance, and smoother transitions for modern user experience.",
    timestamp: "2026-05-05 11:30 AM",
  },
];

export default function Index() {
  const systemScheme = useColorScheme();

  const [manualDark, setManualDark] = useState<boolean | null>(null);
  const isDark = manualDark !== null ? manualDark : systemScheme === "dark";
  const theme = isDark ? themes.dark : themes.light;

  const [openEditor, setOpenEditor] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");

  const filterNotes = notes.filter((notes) => 
    notes.title
      .toLowerCase()
      .includes(search.toLowerCase()) ||
    notes.preview
      .toLowerCase()
      .includes(search.toLowerCase()) 
);

  //Note add Section start Here
  if (openEditor) {
    return (
      <SafeAreaView
        style={[
          styles.container,
          {
            backgroundColor: theme.background,
          },
        ]}
      >
        <StatusBar style={isDark ? "light" : "dark"} />

        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: 40,
            }}
          >
            <ImageBackground
              source={{
                uri: "https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=1200&auto=format&fit=crop",
              }}
              style={styles.editorHeader}
              imageStyle={styles.editorHeaderImage}
            >
              <View style={styles.overlay}>
                <View style={styles.topButtons}>
                  {/* Back */}
                  <Pressable
                    onPress={() => setOpenEditor(false)}
                    style={({ pressed }) => [
                      styles.actionButton,
                      {
                        opacity: pressed ? 0.7 : 1,
                        backgroundColor: theme.card,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.buttonText,
                        {
                          color: theme.text,
                        },
                      ]}
                    >
                      ← Back
                    </Text>
                  </Pressable>

                  {/* Save */}
                  <Pressable
                    style={({ pressed }) => [
                      styles.saveButton,
                      {
                        opacity: pressed ? 0.8 : 1,
                        backgroundColor: theme.accent,
                      },
                    ]}
                  >
                    <Text style={styles.saveText}>Save</Text>
                  </Pressable>
                </View>

                <Text style={styles.headerTitle}>Create Note</Text>
              </View>
            </ImageBackground>

            {/* Inputs */}

            <View style={styles.form}>
              <TextInput
                placeholder="Note Title"
                placeholderTextColor={theme.subtext}
                value={title}
                onChangeText={setTitle}
                style={[
                  styles.titleInput,
                  {
                    backgroundColor: theme.card,
                    color: theme.text,
                  },
                ]}
              />

              <TextInput
                placeholder="Write your note here..."
                placeholderTextColor={theme.subtext}
                multiline
                value={content}
                onChangeText={setContent}
                textAlignVertical="top"
                style={[
                  styles.contentInput,
                  {
                    backgroundColor: theme.card,
                    color: theme.text,
                  },
                ]}
              />
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }


//Home Screen start here
  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
        },
      ]}
    >
      <StatusBar style={isDark ? "light" : "dark"} />

      {/* Header */}

      <View style={styles.header}>
        <Text
          style={[
            styles.heading,
            {
              color: theme.text,
            },
          ]}
        >
          Your Notes
        </Text>

        <Switch
          value={isDark}
          onValueChange={setManualDark}
          trackColor={{
            false: "#ccc",
            true: theme.accent,
          }}
          thumbColor="#fff"
        />
      </View>

      {/* Search */}

      <TextInput
        placeholder="🔍 Search your notes here..."
        placeholderTextColor={theme.subtext}
        value={search}
        onChangeText={setSearch}
        style={[
          styles.searchInput,
          {
            color: theme.text,
            backgroundColor: theme.card,
          },
        ]}
      />

      {/* Home Screen start here */}

      <FlatList
        data={filterNotes}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 120,
        }}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => ({
              opacity: pressed ? 0.8 : 1,
              transform: [
                {
                  scale: pressed ? 0.98 : 1,
                },
              ],
            })}
          >
            <View
              style={[
                styles.card,
                {
                  backgroundColor: theme.card,
                },
              ]}
            >
              <View style={styles.topRow}>
                <View
                  style={[
                    styles.dot,
                    {
                      backgroundColor: theme.accent,
                    },
                  ]}
                />

                <Text
                  style={[
                    styles.date,
                    {
                      color: theme.subtext,
                    },
                  ]}
                >
                  {item.timestamp}
                </Text>
              </View>

              <Text
                style={[
                  styles.title,
                  {
                    color: theme.text,
                  },
                ]}
              >
                {item.title}
              </Text>

              <Text
                numberOfLines={3}
                style={[
                  styles.preview,
                  {
                    color: theme.subtext,
                  },
                ]}
              >
                {item.preview}
              </Text>
            </View>
          </Pressable>
        )}
      />


      <Pressable
        onPress={() => setOpenEditor(true)}
        style={({ pressed }) => [
          styles.fab,
          {
            opacity: pressed ? 0.8 : 1,
            backgroundColor: theme.accent,
          },
        ]}
      >
        <Text style={styles.fabText}>+</Text>
      </Pressable>
    </SafeAreaView>
  );
}


//Home Screen UI StyleSheet start here
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 10,
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },

  heading: {
    fontSize: 32,
    fontWeight: "700",
  },

  searchInput: {
    height: 55,
    borderRadius: 18,
    paddingHorizontal: 18,
    fontSize: 16,
    marginBottom: 20,
  },

  card: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 18,

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 10,
    },

    shadowOpacity: 0.15,
    shadowRadius: 10,

    elevation: 8,
  },

  topRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 20,
    marginRight: 10,
  },

  date: {
    fontSize: 13,
    fontWeight: "500",
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 10,
  },

  preview: {
    fontSize: 15,
    lineHeight: 24,
  },

  fab: {
    position: "absolute",

    right: 25,
    bottom: 35,

    width: 65,
    height: 65,

    borderRadius: 100,

    justifyContent: "center",
    alignItems: "center",

    elevation: 10,

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 8,
    },

    shadowOpacity: 0.25,
    shadowRadius: 10,
  },

  fabText: {
    color: "#fff",
    fontSize: 34,
    fontWeight: "300",
  },

  // Editor StyleSheet start here

  editorHeader: {
    height: 260,
    justifyContent: "space-between",
  },

  editorHeaderImage: {
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",

    padding: 20,
    justifyContent: "space-between",
  },

  topButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  actionButton: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 14,
  },

  saveButton: {
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 14,
  },

  buttonText: {
    fontSize: 15,
    fontWeight: "600",
  },

  saveText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
  },

  headerTitle: {
    color: "#fff",
    fontSize: 34,
    fontWeight: "800",
    marginBottom: 15,
  },

  form: {
    padding: 20,
  },

  titleInput: {
    height: 60,
    borderRadius: 20,
    paddingHorizontal: 18,
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 20,
  },

  contentInput: {
    minHeight: 320,
    borderRadius: 24,
    padding: 20,
    fontSize: 16,
    lineHeight: 28,
  },
});
