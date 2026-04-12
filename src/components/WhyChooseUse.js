import React, { useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Image,
  useWindowDimensions,
} from "react-native";
import { useTranslation } from "../Languages/languages";

const bgImage = require("../../assets/whyusbg.webp");
const mobileBgImage = require("../../assets/mobilebg.webp");
const oneIcon = require("../../assets/oneicon.webp");
const twoIcon = require("../../assets/twoicon.webp");
const threeIcon = require("../../assets/threeicon.webp");

export default function WhyChooseUse() {
  const { width } = useWindowDimensions();
  const { t, currentLang } = useTranslation();

  const isMobile = width < 900;
  const isTablet = width >= 900 && width < 1200;

  const cards = useMemo(
    () => [
      {
        id: "01",
        icon: oneIcon,
        title: t("academySite.whyChooseUs.cards.0.title"),
        description: t("academySite.whyChooseUs.cards.0.description"),
      },
      {
        id: "02",
        icon: twoIcon,
        title: t("academySite.whyChooseUs.cards.1.title"),
        description: t("academySite.whyChooseUs.cards.1.description"),
      },
      {
        id: "03",
        icon: threeIcon,
        title: t("academySite.whyChooseUs.cards.2.title"),
        description: t("academySite.whyChooseUs.cards.2.description"),
      },
    ],
    [t, currentLang]
  );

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
            {t("academySite.whyChooseUs.heading")}
          </Text>

          {isMobile && <View style={styles.mobileHeadingLine} />}

          <View style={[styles.cardsRow, isMobile && styles.cardsColumn]}>
            {cards.map((card, index) => (
              <View
                key={card.id}
                style={[
                  styles.card,
                  isTablet && styles.cardTablet,
                  isMobile && styles.cardMobile,
                  isMobile &&
                    index === cards.length - 1 &&
                    styles.lastCardMobile,
                ]}
              >
                <Image
                  source={card.icon}
                  resizeMode="contain"
                  style={[
                    styles.cardIcon,
                    isMobile && styles.cardIconMobile,
                  ]}
                />

                <Text
                  style={[
                    styles.cardTitle,
                    isTablet && styles.cardTitleTablet,
                    isMobile && styles.cardTitleMobile,
                  ]}
                >
                  {card.title}
                </Text>

                <Text
                  style={[
                    styles.cardDescription,
                    isTablet && styles.cardDescriptionTablet,
                    isMobile && styles.cardDescriptionMobile,
                  ]}
                >
                  {card.description}
                </Text>
              </View>
            ))}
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
    minHeight: 920,
    justifyContent: "center",
  },

  backgroundTablet: {
    minHeight: 860,
  },

  backgroundMobile: {
    minHeight: 0,
    paddingBottom: 0,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(2, 8, 23, 0.08)",
  },

  content: {
    width: "100%",
    maxWidth: 1600,
    alignSelf: "center",
    paddingHorizontal: 46,
    paddingTop: 42,
    paddingBottom: 80,
  },

  contentMobile: {
    paddingHorizontal: 20,
    paddingTop: 34,
    paddingBottom: 10,
  },

  heading: {
    textAlign: "center",
    color: "#FFFFFF",
    fontSize: 46,
    lineHeight: 56,
    fontWeight: "700",
    marginBottom: 196,
  },

  headingTablet: {
    fontSize: 40,
    lineHeight: 48,
  },

  headingMobile: {
    fontSize: 30,
    lineHeight: 38,
    marginBottom: 14,
  },

  mobileHeadingLine: {
    width: "78%",
    alignSelf: "center",
    height: 2,
    borderRadius: 999,
    backgroundColor: "rgba(109, 175, 255, 0.85)",
    marginBottom: 30,
    shadowColor: "#7EC3FF",
    shadowOpacity: 0.9,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 10,
    elevation: 6,
  },

  cardsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "stretch",
  },

  cardsColumn: {
    flexDirection: "column",
  },

  card: {
    width: "31.5%",
    minHeight: 390,
    borderRadius: 18,
    borderWidth: 1.2,
    borderColor: "rgba(108, 170, 255, 0.45)",
    backgroundColor: "rgba(5, 18, 65, 0.18)",
    paddingHorizontal: 34,
    paddingTop: 92,
    paddingBottom: 36,
    overflow: "hidden",
    shadowColor: "#61A8FF",
    shadowOpacity: 0.18,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 10,
    elevation: 6,
  },

  cardTablet: {
    minHeight: 360,
    paddingHorizontal: 24,
    paddingTop: 82,
    paddingBottom: 28,
  },

  cardMobile: {
    width: "100%",
    minHeight: 320,
    marginBottom: 18,
    paddingHorizontal: 24,
    paddingTop: 112,
    paddingBottom: 24,
    alignItems: "center",
  },

  lastCardMobile: {
    marginBottom: 0,
  },

  cardIcon: {
    position: "absolute",
    top: 10,
    left: 18,
    width: 94,
    height: 94,
  },

  cardIconMobile: {
    width: 86,
    height: 86,
    top: 14,
    left: "50%",
    marginLeft: -43,
  },

  cardTitle: {
    color: "#FFFFFF",
    fontSize: 28,
    lineHeight: 38,
    fontWeight: "700",
    marginBottom: 18,
    maxWidth: "95%",
  },

  cardTitleTablet: {
    fontSize: 23,
    lineHeight: 31,
  },

  cardTitleMobile: {
    fontSize: 23,
    lineHeight: 31,
    maxWidth: "100%",
    width: "100%",
    textAlign: "center",
    marginBottom: 14,
  },

  cardDescription: {
    color: "rgba(255,255,255,0.92)",
    fontSize: 20,
    lineHeight: 34,
    fontWeight: "400",
    maxWidth: "96%",
  },

  cardDescriptionTablet: {
    fontSize: 17,
    lineHeight: 28,
  },

  cardDescriptionMobile: {
    fontSize: 16,
    lineHeight: 26,
    maxWidth: "100%",
    width: "100%",
    textAlign: "center",
  },
});