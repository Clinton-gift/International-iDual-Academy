import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  useWindowDimensions,
} from "react-native";

const aboutBottomBg = require("../../assets/aboutbottombg.webp");

export default function About() {
  const { width } = useWindowDimensions();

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
          About International iDual Academy, Cameroon
        </Text>

        <Text
          style={[
            styles.paragraph,
            isTablet && styles.paragraphTablet,
            isMobile && styles.paragraphMobile,
          ]}
        >
          <Text style={styles.bold}>International iDual Academy</Text>, Cameroon
          supports students from admission to graduation at{" "}
          <Text style={styles.bold}>
            IU International University of Applied Sciences, Germany.
          </Text>
        </Text>

        <Text
          style={[
            styles.paragraph,
            isTablet && styles.paragraphTablet,
            isMobile && styles.paragraphMobile,
          ]}
        >
          Our model is built on the <Text style={styles.bold}>dual-study approach</Text>:
          from day one, students begin their journey with both their academic
          studies and a company placement. This allows them to grow in the
          classroom and in the professional world at the same time.
        </Text>

        <Text
          style={[
            styles.paragraph,
            isTablet && styles.paragraphTablet,
            isMobile && styles.paragraphMobile,
          ]}
        >
          Rather than graduating with only a qualification, students graduate
          with a <Text style={styles.bold}>recognized German degree</Text>,{" "}
          <Text style={styles.bold}>practical company experience</Text>, and
          the confidence to demonstrate what they can do. That is the strength
          of the iDual pathway.
        </Text>

        <Text
          style={[
            styles.paragraph,
            styles.lastParagraph,
            isTablet && styles.paragraphTablet,
            isMobile && styles.paragraphMobile,
          ]}
        >
          We also assist students in identifying and applying for{" "}
          <Text style={styles.bold}>scholarship opportunities</Text> offered by{" "}
          <Text style={styles.bold}>
            IU International University of Applied Sciences.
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