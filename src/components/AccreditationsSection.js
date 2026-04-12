import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Image,
  useWindowDimensions,
} from "react-native";
import { useTranslation } from "../Languages/languages";

const desktopBgImage = require("../../assets/Accreditationsdesktopbgimg.webp");
const mobileBgImage = require("../../assets/Accreditationsmobilebgimg.webp");

const accreditation1 = require("../../assets/acreditation1.webp");
const accreditation2 = require("../../assets/acreditation2.webp");
const accreditation3 = require("../../assets/acreditation3.webp");
const accreditation4 = require("../../assets/acreditation4.webp");
const accreditation5 = require("../../assets/acreditation5.webp");
const accreditation6 = require("../../assets/acreditation6.webp");
const accreditation7 = require("../../assets/acreditation7.webp");
const accreditation8 = require("../../assets/acreditation8.webp");

export default function AccreditationsSection() {
  const { width } = useWindowDimensions();
  const { t } = useTranslation();

  const isMobile = width < 900;
  const isTablet = width >= 900 && width < 1200;

  const accreditationTranslations = t("academySite.accreditations");

  const accreditationCards = [
    {
      ...accreditationTranslations.cards[0],
      image: accreditation1,
    },
    {
      ...accreditationTranslations.cards[1],
      image: accreditation2,
    },
    {
      ...accreditationTranslations.cards[2],
      image: accreditation3,
    },
    {
      ...accreditationTranslations.cards[3],
      image: accreditation4,
    },
    {
      ...accreditationTranslations.cards[4],
      image: accreditation5,
    },
    {
      ...accreditationTranslations.cards[5],
      image: accreditation6,
    },
    {
      ...accreditationTranslations.cards[6],
      image: accreditation7,
    },
    {
      ...accreditationTranslations.cards[7],
      image: accreditation8,
    },
  ];

  return (
    <View style={styles.section}>
      <ImageBackground
        source={isMobile ? mobileBgImage : desktopBgImage}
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
            {t("academySite.accreditations.heading")}
          </Text>

          <Text
            style={[
              styles.description,
              isTablet && styles.descriptionTablet,
              isMobile && styles.descriptionMobile,
            ]}
          >
            <Text style={styles.descriptionBold}>
              {t("academySite.accreditations.description.cameroonLabel")}
            </Text>
            {t("academySite.accreditations.description.cameroonPart1")}
            <Text style={styles.descriptionBold}>
              {t("academySite.accreditations.description.cameroonPart2")}
            </Text>
            {t("academySite.accreditations.description.cameroonPart3")}
            <Text style={styles.descriptionBold}>
              {t("academySite.accreditations.description.cameroonPart4")}
            </Text>
            {t("academySite.accreditations.description.cameroonPart5")}
            {"\n\n"}
            <Text style={styles.descriptionBold}>
              {t("academySite.accreditations.description.germanyLabel")}
            </Text>
            {t("academySite.accreditations.description.germanyPart1")}
            <Text style={styles.descriptionBold}>
              {t("academySite.accreditations.description.germanyPart2")}
            </Text>
          </Text>

          <View style={[styles.cardsGrid, isMobile && styles.cardsGridMobile]}>
            {accreditationCards.map((card) => (
              <View
                key={card.id}
                style={[
                  styles.card,
                  isTablet && styles.cardTablet,
                  isMobile && styles.cardMobile,
                ]}
              >
                <Image
                  source={card.image}
                  resizeMode="contain"
                  style={[
                    styles.cardImage,
                    isTablet && styles.cardImageTablet,
                    isMobile && styles.cardImageMobile,
                  ]}
                />

                <View
                  style={[
                    styles.cardTextWrap,
                    isMobile && styles.cardTextWrapMobile,
                  ]}
                >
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
                      styles.cardSubtitle,
                      isTablet && styles.cardSubtitleTablet,
                      isMobile && styles.cardSubtitleMobile,
                    ]}
                  >
                    {card.subtitle}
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
    paddingBottom: 72,
  },

  backgroundTablet: {
    paddingBottom: 56,
  },

  backgroundMobile: {
    paddingBottom: 36,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(2, 8, 23, 0.04)",
  },

  content: {
    width: "100%",
    maxWidth: 1460,
    alignSelf: "center",
    paddingHorizontal: 44,
    paddingTop: 74,
  },

  contentMobile: {
    paddingHorizontal: 20,
    paddingTop: 42,
  },

  heading: {
    textAlign: "center",
    color: "#FFFFFF",
    fontSize: 54,
    lineHeight: 62,
    fontWeight: "800",
    marginBottom: 44,
  },

  headingTablet: {
    fontSize: 46,
    lineHeight: 54,
  },

  headingMobile: {
    fontSize: 34,
    lineHeight: 42,
    marginBottom: 26,
  },

  description: {
    maxWidth: 1120,
    alignSelf: "center",
    textAlign: "center",
    color: "rgba(255,255,255,0.94)",
    fontSize: 25,
    lineHeight: 40,
    marginBottom: 42,
  },

  descriptionTablet: {
    maxWidth: 980,
    fontSize: 21,
    lineHeight: 34,
    marginBottom: 34,
  },

  descriptionMobile: {
    maxWidth: "100%",
    fontSize: 17,
    lineHeight: 28,
    marginBottom: 24,
  },

  descriptionBold: {
    color: "#49A2FF",
    fontWeight: "700",
  },

  cardsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 20,
  },

  cardsGridMobile: {
    gap: 14,
  },

  card: {
    width: "31.7%",
    minHeight: 218,
    borderRadius: 20,
    borderWidth: 1.2,
    borderColor: "rgba(103, 178, 255, 0.55)",
    backgroundColor: "rgba(4, 17, 58, 0.22)",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 18,
    shadowColor: "#58AFFF",
    shadowOpacity: 0.18,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 12,
    elevation: 6,
  },

  cardTablet: {
    width: "47.3%",
    minHeight: 240,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },

  cardMobile: {
    width: "100%",
    minHeight: 150,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
  },

  cardImage: {
    width: 132,
    height: 84,
    marginBottom: 8,
  },

  cardImageTablet: {
    width: 134,
    height: 78,
    marginBottom: 12,
  },

  cardImageMobile: {
    width: 96,
    height: 76,
    marginBottom: 0,
    marginRight: 16,
    flexShrink: 0,
  },

  cardTextWrap: {
    width: "100%",
    alignItems: "center",
  },

  cardTextWrapMobile: {
    flex: 1,
    alignItems: "flex-start",
    justifyContent: "center",
  },

  cardTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    lineHeight: 26,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 6,
  },

  cardTitleTablet: {
    fontSize: 19,
    lineHeight: 25,
  },

  cardTitleMobile: {
    fontSize: 16,
    lineHeight: 22,
    textAlign: "left",
    marginBottom: 4,
  },

  cardSubtitle: {
    color: "#49A2FF",
    fontSize: 15,
    lineHeight: 21,
    fontWeight: "500",
    textAlign: "center",
    marginBottom: 8,
  },

  cardSubtitleTablet: {
    fontSize: 14,
    lineHeight: 20,
  },

  cardSubtitleMobile: {
    fontSize: 14,
    lineHeight: 19,
    textAlign: "left",
    marginBottom: 6,
  },

  cardDescription: {
    color: "rgba(255,255,255,0.82)",
    fontSize: 13,
    lineHeight: 20,
    textAlign: "center",
    maxWidth: "92%",
  },

  cardDescriptionTablet: {
    fontSize: 12.5,
    lineHeight: 19,
    maxWidth: "94%",
  },

  cardDescriptionMobile: {
    maxWidth: "100%",
    fontSize: 12.5,
    lineHeight: 18,
    textAlign: "left",
  },
});