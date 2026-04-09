import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Image,
  useWindowDimensions,
} from "react-native";

const desktopBgImage = require("../../assets/desktopteambg.webp");
const mobileBgImage = require("../../assets/mobileteambg.webp");
const andreImage = require("../../assets/AndreDestinNoubissi.webp");
const stanleyImage = require("../../assets/StanleyMungwe.webp");
const christianImage = require("../../assets/Christian.webp");

const teamMembers = [
  {
    id: "andre",
    prefix: "Dipl. Ing",
    name: "André Noubissi",
    role: "Coordinator & Co-founder",
    description:
      "Leading the vision, partnerships, and international growth of iDual Academy.",
    image: andreImage,
  },
  {
    id: "stanley",
    prefix: "Prof. Dr.-Ing.",
    name: "Stanley Mungwe",
    role: "Dean of Studies & Co-Founder",
    description:
      "Overseeing academic quality, student guidance, and program excellence.",
    image: stanleyImage,
  },
  {
    id: "christian",
    prefix: "",
    name: "OSSONO ONDOUA Christian Charles, MBA",
    role: "Secretary General",
    description:
      "Supporting institutional coordination and administrative excellence at iDual Academy.",
    image: christianImage,
  },
];

export default function MeetOurLeadershipTeam() {
  const { width } = useWindowDimensions();

  const isMobile = width < 900;

  return (
    <View style={styles.section}>
      <ImageBackground
        source={isMobile ? mobileBgImage : desktopBgImage}
        resizeMode="cover"
        style={[styles.background, isMobile && styles.backgroundMobile]}
      >
        <View style={styles.overlay} />

        <View style={[styles.content, isMobile && styles.contentMobile]}>
          <Text style={[styles.heading, isMobile && styles.headingMobile]}>
            Meet Our Leadership Team
          </Text>

          {isMobile && (
            <View style={styles.glowLineWrapMobile}>
              <View style={styles.glowLine} />
            </View>
          )}

          <View style={[styles.cardsRow, isMobile && styles.cardsColumn]}>
            {teamMembers.map((member, index) => {
              const reverseOnMobile = isMobile && index % 2 === 1;

              return (
                <View
                  key={member.id}
                  style={[
                    styles.card,
                    !isMobile && styles.cardDesktop,
                    isMobile && styles.cardMobile,
                  ]}
                >
                  {!isMobile ? (
                    <>
                      <View style={styles.desktopImageWrap}>
                        <View style={styles.desktopImageFrame}>
                          <Image
                            source={member.image}
                            resizeMode="cover"
                            style={styles.desktopImage}
                          />
                        </View>
                      </View>

                      <View style={styles.desktopBody}>
                        <View style={styles.desktopBadgeWrap}>
                          <View style={styles.roleBadge}>
                            <Text style={styles.roleBadgeText}>
                              {member.role}
                            </Text>
                          </View>
                        </View>

                        {!!member.prefix && (
                          <Text style={styles.desktopPrefix}>
                            {member.prefix}
                          </Text>
                        )}

                        <Text style={styles.desktopName}>{member.name}</Text>

                        <Text style={styles.desktopDescription}>
                          {member.description}
                        </Text>
                      </View>
                    </>
                  ) : (
                    <View
                      style={[
                        styles.mobileCardInner,
                        reverseOnMobile && styles.mobileCardInnerReverse,
                      ]}
                    >
                      <View style={styles.mobileImageWrap}>
                        <Image
                          source={member.image}
                          resizeMode="cover"
                          style={styles.mobileImage}
                        />
                      </View>

                      <View style={styles.mobileTextWrap}>
                        <View style={styles.roleBadgeMobile}>
                          <Text style={styles.roleBadgeTextMobile}>
                            {member.role}
                          </Text>
                        </View>

                        {!!member.prefix && (
                          <Text style={styles.mobilePrefix}>
                            {member.prefix}
                          </Text>
                        )}

                        <Text style={styles.mobileName}>{member.name}</Text>

                        <Text style={styles.mobileDescription}>
                          {member.description}
                        </Text>
                      </View>
                    </View>
                  )}
                </View>
              );
            })}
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
    minHeight: 760,
    paddingBottom: 40,
  },

  backgroundMobile: {
    minHeight: 0,
    paddingBottom: 36,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(2, 8, 23, 0.08)",
  },

  content: {
    width: "100%",
    maxWidth: 1180,
    alignSelf: "center",
    paddingHorizontal: 28,
    paddingTop: 154,
  },

  contentMobile: {
    paddingHorizontal: 18,
    paddingTop: 48,
  },

  heading: {
    textAlign: "center",
    color: "#FFFFFF",
    fontSize: 40,
    lineHeight: 42,
    fontWeight: "700",
    marginBottom: 144,
  },

  headingMobile: {
    fontSize: 34,
    lineHeight: 42,
    marginBottom: 20,
  },

  glowLineWrap: {
    width: "92%",
    alignSelf: "center",
    marginBottom: 34,
  },

  glowLineWrapMobile: {
    width: "92%",
    marginBottom: 38,
  },

  glowLine: {
    width: "100%",
    height: 2,
    borderRadius: 999,
    backgroundColor: "rgba(118, 184, 255, 0.96)",
    shadowColor: "#77B8FF",
    shadowOpacity: 1,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 14,
    elevation: 8,
  },

  cardsRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "stretch",
    flexWrap: "wrap",
    gap: 24,
  },

  cardsColumn: {
    flexDirection: "column",
  },

  card: {
    overflow: "hidden",
    borderRadius: 26,
    borderWidth: 1.2,
    borderColor: "rgba(114, 176, 255, 0.72)",
    backgroundColor: "rgba(4, 16, 58, 0.30)",
    shadowColor: "#5FAFFF",
    shadowOpacity: 0.28,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 14,
    elevation: 9,
  },

  cardDesktop: {
    width: "31.8%",
  },

  cardMobile: {
    width: "100%",
    marginBottom: 24,
  },

  desktopImageWrap: {
    width: "100%",
    height: 240,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 18,
    paddingHorizontal: 18,
    backgroundColor: "rgba(5, 18, 70, 0.22)",
  },

  desktopImageFrame: {
    width: "48%",
    height: "100%",
    borderRadius: 20,
    overflow: "hidden",
  },

  desktopImage: {
    width: "100%",
    height: "100%",
  },

  desktopBadgeWrap: {
    alignItems: "center",
    marginBottom: 14,
  },

  desktopBody: {
    paddingTop: 18,
    paddingHorizontal: 22,
    paddingBottom: 22,
    alignItems: "center",
    backgroundColor: "rgba(5, 18, 70, 0.60)",
  },

  desktopPrefix: {
    color: "#FFFFFF",
    fontSize: 20,
    lineHeight: 26,
    fontWeight: "400",
    textAlign: "center",
    marginBottom: 6,
  },

  desktopName: {
    color: "#FFFFFF",
    fontSize: 24,
    lineHeight: 30,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 12,
  },

  desktopDescription: {
    color: "rgba(255,255,255,0.94)",
    fontSize: 13,
    lineHeight: 22,
    textAlign: "center",
    maxWidth: "88%",
  },

  mobileCardInner: {
    flexDirection: "row",
    minHeight: 320,
  },

  mobileCardInnerReverse: {
    flexDirection: "row-reverse",
  },

  mobileImageWrap: {
    width: "44%",
    minHeight: 320,
  },

  mobileImage: {
    width: "100%",
    height: "100%",
  },

  mobileTextWrap: {
    flex: 1,
    paddingHorizontal: 18,
    paddingVertical: 24,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(4, 16, 58, 0.34)",
  },

  mobilePrefix: {
    color: "#FFFFFF",
    fontSize: 16,
    lineHeight: 22,
    fontWeight: "400",
    textAlign: "center",
    marginBottom: 4,
  },

  mobileName: {
    color: "#FFFFFF",
    fontSize: 23,
    lineHeight: 30,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 12,
  },

  mobileDescription: {
    color: "rgba(255,255,255,0.94)",
    fontSize: 13,
    lineHeight: 22,
    textAlign: "center",
  },

  roleBadge: {
    minHeight: 38,
    alignSelf: "center",
    paddingHorizontal: 30,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1.2,
    borderColor: "rgba(108, 177, 255, 0.92)",
    backgroundColor: "rgba(19, 52, 142, 0.66)",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#5EAFFF",
    shadowOpacity: 0.9,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 12,
    elevation: 7,
  },

  roleBadgeMobile: {
    minHeight: 42,
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 999,
    borderWidth: 1.1,
    borderColor: "rgba(108, 177, 255, 0.92)",
    backgroundColor: "rgba(19, 52, 142, 0.66)",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#5EAFFF",
    shadowOpacity: 0.85,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 10,
    elevation: 6,
    marginBottom: 18,
    maxWidth: "100%",
  },

  roleBadgeText: {
    color: "#FFFFFF",
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "700",
    textAlign: "center",
  },

  roleBadgeTextMobile: {
    color: "#FFFFFF",
    fontSize: 12,
    lineHeight: 17,
    fontWeight: "700",
    textAlign: "center",
  },
});