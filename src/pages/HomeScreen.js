import React, { useRef, useState } from "react";
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  ScrollView,
  View,
  Platform,
} from "react-native";
import ComputerScienceWithAI from "../components/ComputerScienceWithAI";
import WhyChooseUse from "../components/WhyChooseUse";
import OurStudyPrograms from "../components/OurStudyPrograms";
import MeetOurLeadershipTeam from "../components/MeetOurLeadershipTeam";
import AccreditationsSection from "../components/AccreditationsSection";
import About from "../components/About";
import Footer from "../components/Footer";
import ContactFloatingButton from "../components/ContactFloatingButton";

export default function HomeScreen() {
  const scrollViewRef = useRef(null);
  const programsSectionYRef = useRef(0);

  const [selectedProgramsTab, setSelectedProgramsTab] = useState("bachelor");
  const [currentPage, setCurrentPage] = useState("home");
  const [activeNavKey, setActiveNavKey] = useState("home");

  const runAfterRender = (callback) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        callback?.();
      });
    });
  };

  const scrollToTop = () => {
    if (Platform.OS === "web") {
      if (
        typeof window !== "undefined" &&
        typeof window.scrollTo === "function"
      ) {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
        return;
      }
    }

    scrollViewRef.current?.scrollTo({
      y: 0,
      animated: true,
    });
  };

  const scrollToProgramsSection = () => {
    if (Platform.OS === "web") {
      const target =
        typeof document !== "undefined"
          ? document.getElementById("our-study-programmes-section")
          : null;

      if (target && typeof target.scrollIntoView === "function") {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        return;
      }
    }

    scrollViewRef.current?.scrollTo({
      y: Math.max(programsSectionYRef.current - 20, 0),
      animated: true,
    });
  };

  const handleNavigateHome = () => {
    setCurrentPage("home");
    setActiveNavKey("home");

    runAfterRender(() => {
      scrollToTop();
    });
  };

  const handleNavigateToAbout = () => {
    setCurrentPage("about");
    setActiveNavKey("about");

    runAfterRender(() => {
      scrollToTop();
    });
  };

  const handleNavigateToPrograms = (tabKey) => {
    const safeTab =
      tabKey === "bachelor" || tabKey === "master" || tabKey === "mba"
        ? tabKey
        : "bachelor";

    setSelectedProgramsTab(safeTab);
    setCurrentPage("home");
    setActiveNavKey(safeTab);

    runAfterRender(() => {
      scrollToProgramsSection();
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#020817" />

      <View style={styles.page}>
        <ScrollView
          ref={scrollViewRef}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <ComputerScienceWithAI
            currentPage={currentPage}
            activeNavKey={activeNavKey}
            onNavigateHome={handleNavigateHome}
            onNavigateToPrograms={handleNavigateToPrograms}
            onNavigateToAbout={handleNavigateToAbout}
          />

          {currentPage === "home" ? (
            <>
              <WhyChooseUse />

              <View
                nativeID="our-study-programmes-section"
                onLayout={(event) => {
                  programsSectionYRef.current = event.nativeEvent.layout.y;
                }}
              >
                <OurStudyPrograms selectedTab={selectedProgramsTab} />
              </View>

              <MeetOurLeadershipTeam />
              <AccreditationsSection />
            </>
          ) : (
            <About />
          )}

          <Footer />
        </ScrollView>

        <ContactFloatingButton />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#020817",
  },

  page: {
    flex: 1,
    backgroundColor: "#020817",
  },

  scrollContent: {
    flexGrow: 1,
    backgroundColor: "#020817",
  },
});