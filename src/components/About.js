import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  useWindowDimensions,
} from "react-native";
import { useTranslation } from "../Languages/languages";

const aboutBottomBg = require("../../assets/aboutbottombg.webp");

export default function About() {
  const { width } = useWindowDimensions();
  const { t } = useTranslation();

  const isMobile = width < 900;
  const isTablet = width >= 900 && width < 1200;

  return (
    <ImageBackground
      source={aboutBottomBg}
      resizeMode="cover"
      style={styles.section}
      imageStyle={styles.sectionImage}
    >
      <View style={styles.overlay} />

      <View
        style={[
          styles.contentWrap,
          isTablet && styles.contentWrapTablet,
          isMobile && styles.contentWrapMobile,
        ]}
      >
        <Text
          style={[
            styles.title,
            isTablet && styles.titleTablet,
            isMobile && styles.titleMobile,
          ]}
        >
          {t("academySite.aboutSection.title")}
        </Text>

        <Text
          style={[
            styles.paragraph,
            isTablet && styles.paragraphTablet,
            isMobile && styles.paragraphMobile,
          ]}
        >
          <Text style={styles.bold}>
            {t("academySite.aboutSection.paragraph1.part1")}
          </Text>
          {t("academySite.aboutSection.paragraph1.part2")}
          <Text style={styles.bold}>
            {t("academySite.aboutSection.paragraph1.part3")}
          </Text>
        </Text>

        <Text
          style={[
            styles.paragraph,
            isTablet && styles.paragraphTablet,
            isMobile && styles.paragraphMobile,
          ]}
        >
          {t("academySite.aboutSection.paragraph2.part1")}
          <Text style={styles.bold}>
            {t("academySite.aboutSection.paragraph2.part2")}
          </Text>
          {t("academySite.aboutSection.paragraph2.part3")}
        </Text>

        <Text
          style={[
            styles.paragraph,
            isTablet && styles.paragraphTablet,
            isMobile && styles.paragraphMobile,
          ]}
        >
          {t("academySite.aboutSection.paragraph3.part1")}
          <Text style={styles.bold}>
            {t("academySite.aboutSection.paragraph3.part2")}
          </Text>
          {t("academySite.aboutSection.paragraph3.part3")}
          <Text style={styles.bold}>
            {t("academySite.aboutSection.paragraph3.part4")}
          </Text>
          {t("academySite.aboutSection.paragraph3.part5")}
        </Text>

        <Text
          style={[
            styles.paragraph,
            styles.lastParagraph,
            isTablet && styles.paragraphTablet,
            isMobile && styles.paragraphMobile,
          ]}
        >
          {t("academySite.aboutSection.paragraph4.part1")}
          <Text style={styles.bold}>
            {t("academySite.aboutSection.paragraph4.part2")}
          </Text>
          {t("academySite.aboutSection.paragraph4.part3")}
          <Text style={styles.bold}>
            {t("academySite.aboutSection.paragraph4.part4")}
          </Text>
        </Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  section: {
    width: "100%",
    minHeight: 720,
    justifyContent: "center",
    backgroundColor: "#020817",
    marginTop: -2,
  },

  sectionImage: {
    resizeMode: "cover",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(2, 8, 23, 0.08)",
  },

  contentWrap: {
    width: "100%",
    maxWidth: 1160,
    alignSelf: "center",
    paddingHorizontal: 34,
    paddingTop: 1,
    paddingBottom: 86,
  },

  contentWrapTablet: {
    paddingHorizontal: 28,
    paddingTop: 40,
    paddingBottom: 72,
  },

  contentWrapMobile: {
    paddingHorizontal: 18,
    paddingTop: 34,
    paddingBottom: 56,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 34,
    lineHeight: 42,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 34,
  },

  titleTablet: {
    fontSize: 30,
    lineHeight: 38,
  },

  titleMobile: {
    fontSize: 22,
    lineHeight: 30,
    marginBottom: 26,
  },

  paragraph: {
    color: "rgba(255,255,255,0.94)",
    fontSize: 18,
    lineHeight: 34,
    marginBottom: 24,
    maxWidth: 980,
    alignSelf: "center",
  },

  paragraphTablet: {
    fontSize: 17,
    lineHeight: 31,
    maxWidth: 900,
  },

  paragraphMobile: {
    fontSize: 15,
    lineHeight: 28,
    maxWidth: "100%",
    marginBottom: 18,
  },

  lastParagraph: {
    marginBottom: 0,
  },

  bold: {
    color: "#49A2FF",
    fontWeight: "700",
  },
});