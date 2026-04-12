import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Image,
  TouchableOpacity,
  useWindowDimensions,
} from "react-native";
import { useTranslation } from "../Languages/languages";
import BachelorPrograms from "./BachelorPrograms";
import MasterPrograms from "./MasterPrograms";
import MBAPrograms from "./MBAPrograms";

const bgImage = require("../../assets/programsbgimage.webp");
const mobileBgImage = require("../../assets/Programsmobilebgimage.webp");
const bachelorIcon = require("../../assets/Bachelor.webp");
const masterIcon = require("../../assets/Master.webp");
const mbaIcon = require("../../assets/MBA.webp");

export default function OurStudyPrograms({ selectedTab = "bachelor" }) {
  const { width } = useWindowDimensions();
  const { t, currentLang } = useTranslation();
  const [activeTab, setActiveTab] = useState(selectedTab);

  const isMobile = width < 900;
  const isTablet = width >= 900 && width < 1200;

  const tabs = useMemo(
    () => [
      {
        key: "bachelor",
        label: t("academySite.studyPrograms.tabs.bachelor"),
        icon: bachelorIcon,
      },
      {
        key: "master",
        label: t("academySite.studyPrograms.tabs.master"),
        icon: masterIcon,
      },
      {
        key: "mba",
        label: t("academySite.studyPrograms.tabs.mba"),
        icon: mbaIcon,
      },
    ],
    [t, currentLang]
  );

  useEffect(() => {
    setActiveTab(selectedTab || "bachelor");
  }, [selectedTab]);

  const renderActivePrograms = () => {
    if (activeTab === "bachelor") {
      return <BachelorPrograms isMobile={isMobile} isTablet={isTablet} />;
    }

    if (activeTab === "master") {
      return <MasterPrograms isMobile={isMobile} isTablet={isTablet} />;
    }

    return <MBAPrograms isMobile={isMobile} isTablet={isTablet} />;
  };

  return (
    <View style={styles.section}>
      <ImageBackground
        source={isMobile ? mobileBgImage : bgImage}
        resizeMode="cover"
        style={[
          styles.background,
          isTablet && styles.backgroundTablet,
          isMobile && styles.backgroundMobile,
        ]}
      >
        <View style={styles.overlay} />

        <View style={[styles.content, isMobile && styles.contentMobile]}>
          <Text
            style={[
              styles.heading,
              isTablet && styles.headingTablet,
              isMobile && styles.headingMobile,
            ]}
          >
            {t("academySite.studyPrograms.heading")}
          </Text>

          <View
            style={[
              styles.programmesBlock,
              isMobile && styles.programmesBlockMobile,
            ]}
          >
            <View style={[styles.tabsWrap, isMobile && styles.tabsWrapMobile]}>
              {tabs.map((tab, index) => {
                const isActive = activeTab === tab.key;

                return (
                  <TouchableOpacity
                    key={tab.key}
                    activeOpacity={0.85}
                    style={[
                      styles.tabButton,
                      isActive && styles.tabButtonActive,
                      index === tabs.length - 1 && styles.tabButtonLast,
                      isMobile && styles.tabButtonMobile,
                    ]}
                    onPress={() => setActiveTab(tab.key)}
                  >
                    <Image
                      source={tab.icon}
                      resizeMode="contain"
                      style={[styles.tabIcon, isMobile && styles.tabIconMobile]}
                    />
                    <Text
                      style={[
                        styles.tabText,
                        isActive && styles.tabTextActive,
                        isMobile && styles.tabTextMobile,
                      ]}
                    >
                      {tab.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {renderActivePrograms()}
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: "100%",
    backgroundColor: "#020817",
  },

  background: {
    width: "100%",
    minHeight: 860,
  },

  backgroundTablet: {
    minHeight: 820,
  },

  backgroundMobile: {
    minHeight: 0,
    paddingBottom: 20,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(2, 8, 23, 0.06)",
  },

  content: {
    width: "100%",
    maxWidth: 1600,
    alignSelf: "center",
    paddingHorizontal: 46,
    paddingTop: 64,
    paddingBottom: 10,
    minHeight: 860,
  },

  contentMobile: {
    paddingHorizontal: 16,
    paddingTop: 44,
    paddingBottom: 18,
    minHeight: 0,
  },

  heading: {
    textAlign: "center",
    color: "#FFFFFF",
    fontSize: 40,
    lineHeight: 48,
    fontWeight: "700",
    marginBottom: 22,
  },

  headingTablet: {
    fontSize: 38,
    lineHeight: 46,
  },

  headingMobile: {
    fontSize: 29,
    lineHeight: 36,
    marginTop: 96,
    marginBottom: 24,
  },

  programmesBlock: {
    marginTop: 38,
  },

  programmesBlockMobile: {
    marginTop: 26,
  },

  tabsWrap: {
    width: 560,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(124, 181, 255, 0.22)",
    backgroundColor: "rgba(22, 42, 134, 0.42)",
    marginBottom: 18,
  },

  tabsWrapMobile: {
    width: "72%",
    minWidth: 300,
    maxWidth: 360,
    marginBottom: 14,
    borderRadius: 10,
  },

  tabButton: {
    flex: 1,
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRightWidth: 1,
    borderRightColor: "rgba(255,255,255,0.08)",
    paddingHorizontal: 12,
  },

  tabButtonMobile: {
    minHeight: 40,
    paddingHorizontal: 6,
  },

  tabButtonActive: {
    backgroundColor: "rgba(20, 62, 210, 0.65)",
  },

  tabButtonLast: {
    borderRightWidth: 0,
  },

  tabIcon: {
    width: 28,
    height: 28,
    marginRight: 10,
  },

  tabIconMobile: {
    width: 16,
    height: 16,
    marginRight: 5,
  },

  tabText: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 18,
    fontWeight: "500",
  },

  tabTextActive: {
    color: "#FFFFFF",
    fontWeight: "700",
  },

  tabTextMobile: {
    fontSize: 11,
  },
});