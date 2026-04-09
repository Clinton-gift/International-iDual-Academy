import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  Image,
  ImageBackground,
  useWindowDimensions,
  Modal,
  Linking,
  Platform,
} from "react-native";

const bgImage = require("../../assets/bgmg.webp");
const ladyImage = require("../../assets/ladyimage.webp");
const logoIcon = require("../../assets/logoicon.webp");
const aboutTopBg = require("../../assets/abouttopbg.webp");

const navItems = [
  { key: "home", label: "Home" },
  { key: "bachelor", label: "Bachelor", programTab: "bachelor" },
  { key: "master", label: "Master", programTab: "master" },
  { key: "mba", label: "MBA", programTab: "mba" },
  { key: "about", label: "About" },
];

function MenuIcon() {
  return (
    <View style={styles.menuIconWrap}>
      <View style={styles.menuLine} />
      <View style={styles.menuLine} />
      <View style={styles.menuLine} />
    </View>
  );
}

export default function ComputerScienceWithAI({
  currentPage = "home",
  activeNavKey = "home",
  onNavigateHome,
  onNavigateToPrograms,
  onNavigateToAbout,
}) {
  const { width, height } = useWindowDimensions();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredNavKey, setHoveredNavKey] = useState(null);

  const isMobile = width < 900;
  const isTablet = width >= 900 && width < 1200;
  const isDesktop = width >= 1200;
  const isCompactDesktop = isDesktop && (height < 860 || width < 1360);
  const isAboutPage = currentPage === "about";

  const shellHorizontalPadding = isMobile ? 14 : isTablet ? 24 : 34;
  const pageMinHeight = isAboutPage ? undefined : height;

  const aboutHeroHeight = isMobile
    ? 230
    : isTablet
    ? 300
    : Math.min(width * 0.29, 470);

  const logoWidth = isMobile ? 155 : isTablet ? 215 : 250;
  const logoHeight = isMobile ? 58 : isTablet ? 84 : 96;

  const titleFontSize = isMobile ? 25 : isTablet ? 36 : isCompactDesktop ? 39 : 41;
  const titleLineHeight = isMobile ? 34 : isTablet ? 43 : isCompactDesktop ? 47 : 49;

  const subtitleFontSize = isMobile ? 12 : isTablet ? 20 : 22;
  const subtitleLineHeight = isMobile ? 18 : isTablet ? 27 : 29;

  const desktopHeroTopGap = isTablet ? 18 : isCompactDesktop ? 20 : 28;

  const desktopGirlTargetHeight = isCompactDesktop ? 660 : 720;
  const desktopGirlMaxHeight = Math.max(560, height - 220);
  const computedDesktopGirlHeight = Math.min(
    desktopGirlTargetHeight,
    desktopGirlMaxHeight
  );

  const girlHeight = isMobile ? 420 : isTablet ? 540 : computedDesktopGirlHeight;
  const girlWidth = isMobile
    ? 285
    : isTablet
    ? 430
    : Math.round(computedDesktopGirlHeight * 0.81);

  const leftColumnMaxWidth = isMobile
    ? undefined
    : isTablet
    ? 720
    : isCompactDesktop
    ? 920
    : 980;

  const girlShiftRight = isMobile ? 18 : isTablet ? 10 : 42;

  const resolvedActiveNavKey =
    activeNavKey || (isAboutPage ? "about" : "home");

  const handleNavPress = (item) => {
    if (item.key === "home") {
      onNavigateHome?.();
    } else if (item.key === "about") {
      onNavigateToAbout?.();
    } else if (item.programTab) {
      onNavigateToPrograms?.(item.programTab);
    }

    if (isMobile) {
      setMobileMenuOpen(false);
    }
  };

  const whatsappNumber = "659514970";

  const openWhatsApp = async () => {
    const message =
      "Hello, I would like to get more information about iDual Academy.";

    const nativeUrl = `whatsapp://send?phone=237${whatsappNumber}&text=${encodeURIComponent(
      message
    )}`;
    const webUrl = `https://wa.me/237${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    try {
      if (Platform.OS === "web") {
        await Linking.openURL(webUrl);
        return;
      }

      const supported = await Linking.canOpenURL(nativeUrl);
      await Linking.openURL(supported ? nativeUrl : webUrl);
    } catch {
      await Linking.openURL(webUrl);
    }
  };

  return (
    <View style={[styles.page, !isAboutPage && { minHeight: pageMinHeight }]}>
      <ImageBackground
        source={bgImage}
        resizeMode="cover"
        style={[styles.background, !isAboutPage && { minHeight: pageMinHeight }]}
        imageStyle={styles.backgroundImage}
      >
        <View style={styles.overlay} />

        <View
          style={[
            styles.shell,
            isTablet && styles.shellTablet,
            isMobile && styles.shellMobile,
          ]}
        >
          {isMobile ? (
            <>
              <View style={styles.mobileTopArea}>
                <View style={styles.mobileHeader}>
                  <Image
                    source={logoIcon}
                    resizeMode="contain"
                    style={{ width: logoWidth, height: logoHeight }}
                  />

                  <View style={styles.mobileHeaderRight}>
                    <TouchableOpacity
                      activeOpacity={0.85}
                      style={styles.mobileApplyNowButton}
                      onPress={openWhatsApp}
                    >
                      <Text style={styles.mobileApplyNowText}>Apply Now</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      activeOpacity={0.85}
                      style={styles.mobileMenuButton}
                      onPress={() => setMobileMenuOpen((prev) => !prev)}
                    >
                      <MenuIcon />
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={styles.separator} />
              </View>

              {isAboutPage ? (
                <ImageBackground
                  source={aboutTopBg}
                  resizeMode="cover"
                  style={[
                    styles.mobileAboutHeroSection,
                    {
                      height: aboutHeroHeight,
                      marginLeft: -shellHorizontalPadding,
                      marginRight: -shellHorizontalPadding,
                      marginBottom: -2,
                    },
                  ]}
                  imageStyle={styles.mobileAboutHeroImage}
                >
                  <View style={styles.mobileAboutHeroOverlay} />
                  <View style={styles.mobileAboutHeroContent}>
                    <Text style={styles.mobileAboutTitle}>About Us</Text>
                  </View>
                </ImageBackground>
              ) : (
                <View style={styles.mobileHeroSection}>
                  <View style={styles.mobileTextBlock}>
                    <Text
                      style={[
                        styles.mobileHeroTitle,
                        {
                          fontSize: titleFontSize,
                          lineHeight: titleLineHeight,
                        },
                      ]}
                    >
                      Study from Cameroon and{"\n"}
                      earn a recognized{"\n"}
                      German degree with{"\n"}
                      a scholarship at{"\n"}
                      Germany&apos;s IU
                    </Text>

                    <Text
                      style={[
                        styles.mobileHeroSubtitle,
                        {
                          fontSize: subtitleFontSize,
                          lineHeight: subtitleLineHeight,
                        },
                      ]}
                    >
                      International University{"\n"}
                      of Applied Sciences.
                    </Text>

                    <View style={styles.mobileCtaStack}>
                      <TouchableOpacity
                        activeOpacity={0.85}
                        style={[styles.mobileCtaButton, styles.mobilePrimaryCta]}
                        onPress={openWhatsApp}
                      >
                        <Text style={styles.mobilePrimaryCtaText}>Apply</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        activeOpacity={0.85}
                        style={[styles.mobileCtaButton, styles.mobileSecondaryCta]}
                        onPress={openWhatsApp}
                      >
                        <Text style={styles.mobileSecondaryCtaText}>
                          Request{"\n"}Free Information
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>

                  <Image
                    source={ladyImage}
                    resizeMode="contain"
                    style={[
                      styles.mobileGirlImage,
                      {
                        width: girlWidth,
                        height: girlHeight,
                        transform: [{ translateX: girlShiftRight }],
                      },
                    ]}
                  />
                </View>
              )}
            </>
          ) : (
            <>
              <View style={styles.header}>
                <Image
                  source={logoIcon}
                  resizeMode="contain"
                  style={{ width: logoWidth, height: logoHeight }}
                />

                <View style={styles.navWrap}>
                  {navItems.map((item) => {
                    const isActive = item.key === resolvedActiveNavKey;
                    const isHovered = item.key === hoveredNavKey;

                    return (
                      <Pressable
                        key={item.key}
                        onPress={() => handleNavPress(item)}
                        onHoverIn={() => setHoveredNavKey(item.key)}
                        onHoverOut={() =>
                          setHoveredNavKey((prev) =>
                            prev === item.key ? null : prev
                          )
                        }
                        style={[
                          styles.navItem,
                          (isHovered || isActive) && styles.navItemHighlighted,
                          isActive && styles.navItemActive,
                        ]}
                      >
                        <Text
                          style={[
                            styles.navText,
                            isTablet && styles.navTextTablet,
                            (isHovered || isActive) && styles.navTextHover,
                            isActive && styles.navTextActive,
                          ]}
                        >
                          {item.label}
                        </Text>

                        {(isHovered || isActive) && (
                          <View
                            style={[
                              styles.navAccent,
                              isActive ? styles.navAccentActive : styles.navAccentHover,
                            ]}
                          />
                        )}
                      </Pressable>
                    );
                  })}
                </View>

                <View style={styles.headerButtons}>
                  <TouchableOpacity
                    activeOpacity={0.85}
                    style={[styles.headerButton, styles.primaryHeaderButton]}
                    onPress={openWhatsApp}
                  >
                    <Text style={styles.headerButtonText}>Apply Now</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    activeOpacity={0.85}
                    style={[styles.headerButton, styles.secondaryHeaderButton]}
                    onPress={openWhatsApp}
                  >
                    <Text style={styles.headerButtonText}>
                      Request Information
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.separator} />

              {isAboutPage ? (
                <ImageBackground
                  source={aboutTopBg}
                  resizeMode="cover"
                  style={[
                    styles.aboutHeroSection,
                    {
                      height: aboutHeroHeight,
                      marginLeft: -shellHorizontalPadding,
                      marginRight: -shellHorizontalPadding,
                      marginBottom: -2,
                    },
                  ]}
                  imageStyle={styles.aboutHeroImage}
                >
                  <View style={styles.aboutHeroOverlay} />

                  <View style={styles.aboutHeroContent}>
                    <Text style={styles.aboutHeroTitle}>About Us</Text>
                  </View>
                </ImageBackground>
              ) : (
                <View
                  style={[
                    styles.heroSection,
                    styles.heroSectionDesktop,
                    { paddingTop: desktopHeroTopGap },
                  ]}
                >
                  <View
                    style={[
                      styles.leftColumn,
                      {
                        maxWidth: leftColumnMaxWidth,
                        paddingBottom: isCompactDesktop ? 24 : 36,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.heroTitle,
                        {
                          fontSize: titleFontSize,
                          lineHeight: titleLineHeight,
                        },
                      ]}
                    >
                      Study from Cameroon and{"\n"}
                      earn a recognized German degree{"\n"}
                      with a scholarship at Germany&apos;s
                    </Text>

                    <Text
                      style={[
                        styles.heroSubtitle,
                        {
                          fontSize: subtitleFontSize,
                          lineHeight: subtitleLineHeight,
                        },
                      ]}
                    >
                      IU International University of Applied Sciences.
                    </Text>

                    <View style={styles.ctaRow}>
                      <TouchableOpacity
                        activeOpacity={0.85}
                        style={[styles.ctaButton, styles.primaryCtaButton]}
                        onPress={openWhatsApp}
                      >
                        <Text style={styles.primaryCtaText}>Apply</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        activeOpacity={0.85}
                        style={[styles.ctaButton, styles.secondaryCtaButton]}
                        onPress={openWhatsApp}
                      >
                        <Text style={styles.secondaryCtaText}>
                          Request Free Information
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>

                  <View
                    style={[
                      styles.rightColumn,
                      styles.rightColumnDesktop,
                      { paddingTop: 0 },
                    ]}
                  >
                    <Image
                      source={ladyImage}
                      resizeMode="contain"
                      style={[
                        styles.girlImage,
                        {
                          width: girlWidth,
                          height: girlHeight,
                          transform: [{ translateX: girlShiftRight }],
                        },
                      ]}
                    />
                  </View>
                </View>
              )}
            </>
          )}
        </View>
      </ImageBackground>

      {isMobile && mobileMenuOpen && (
        <Modal
          transparent
          visible={mobileMenuOpen}
          animationType="none"
          onRequestClose={() => setMobileMenuOpen(false)}
        >
          <View style={styles.mobileMenuModalRoot}>
            <Pressable
              style={styles.mobileMenuBackdrop}
              onPress={() => setMobileMenuOpen(false)}
            />

            <View pointerEvents="box-none" style={styles.mobileMenuPortal}>
              <View style={styles.mobileMenuDropdown}>
                {navItems.map((item) => {
                  const isActive = item.key === resolvedActiveNavKey;

                  return (
                    <TouchableOpacity
                      key={item.key}
                      activeOpacity={0.85}
                      style={[
                        styles.mobileMenuItem,
                        isActive && styles.mobileMenuItemActive,
                      ]}
                      onPress={() => handleNavPress(item)}
                    >
                      <Text
                        style={[
                          styles.mobileMenuItemText,
                          isActive && styles.mobileMenuItemTextActive,
                        ]}
                      >
                        {item.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}

                <TouchableOpacity
                  activeOpacity={0.85}
                  style={styles.mobileMenuSecondaryButton}
                  onPress={() => setMobileMenuOpen(false)}
                >
                  <Text style={styles.mobileMenuSecondaryButtonText}>
                    Request Information
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    width: "100%",
    backgroundColor: "#020817",
  },

  background: {
    width: "100%",
  },

  backgroundImage: {
    opacity: 1,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(2, 8, 23, 0.10)",
  },

  shell: {
    flex: 1,
    width: "100%",
    maxWidth: 1600,
    alignSelf: "center",
    paddingHorizontal: 34,
    paddingTop: 18,
    paddingBottom: 0,
  },

  shellTablet: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },

  shellMobile: {
    paddingHorizontal: 14,
    paddingTop: 12,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 84,
  },

  navWrap: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 20,
  },

  navItem: {
    minHeight: 46,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 6,
    position: "relative",
    borderWidth: 1,
    borderColor: "transparent",
    backgroundColor: "transparent",
  },

  navItemHighlighted: {
    backgroundColor: "rgba(73,162,255,0.10)",
    borderColor: "rgba(73,162,255,0.28)",
    shadowColor: "#49A2FF",
    shadowOpacity: 0.16,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },

  navItemActive: {
    backgroundColor: "rgba(73,162,255,0.16)",
    borderColor: "rgba(73,162,255,0.52)",
    shadowColor: "#49A2FF",
    shadowOpacity: 0.24,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 5 },
  },

  navText: {
    color: "rgba(255,255,255,0.82)",
    fontSize: 16,
    fontWeight: "600",
  },

  navTextHover: {
    color: "#FFFFFF",
  },

  navTextActive: {
    color: "#FFFFFF",
    fontWeight: "700",
  },

  navTextTablet: {
    fontSize: 15,
  },

  navAccent: {
    position: "absolute",
    left: 14,
    right: 14,
    bottom: 6,
    height: 3,
    borderRadius: 999,
  },

  navAccentHover: {
    backgroundColor: "rgba(73,162,255,0.45)",
  },

  navAccentActive: {
    backgroundColor: "#49A2FF",
  },

  headerButtons: {
    flexDirection: "row",
    alignItems: "center",
  },

  headerButton: {
    height: 46,
    borderRadius: 12,
    paddingHorizontal: 28,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    marginLeft: 12,
  },

  primaryHeaderButton: {
    backgroundColor: "#1E5EFF",
    borderColor: "#1E5EFF",
  },

  secondaryHeaderButton: {
    backgroundColor: "transparent",
    borderColor: "rgba(255,255,255,0.22)",
  },

  headerButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },

  separator: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.12)",
    marginTop: 6,
    marginBottom: 0,
  },

  heroSection: {
    flex: 1,
    flexDirection: "row",
    alignItems: "stretch",
  },

  heroSectionDesktop: {
    overflow: "visible",
  },

  leftColumn: {
    flex: 1.18,
    justifyContent: "center",
    paddingTop: 0,
    paddingBottom: 36,
  },

  heroTitle: {
    color: "#FFFFFF",
    fontWeight: "800",
    letterSpacing: -0.8,
    marginBottom: 16,
  },

  heroSubtitle: {
    color: "#FFFFFF",
    fontWeight: "700",
    marginBottom: 28,
  },

  ctaRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  ctaButton: {
    minHeight: 44,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 28,
    borderWidth: 1,
    marginRight: 14,
  },

  primaryCtaButton: {
    minWidth: 150,
    backgroundColor: "#1E5EFF",
    borderColor: "#1E5EFF",
  },

  secondaryCtaButton: {
    minWidth: 300,
    backgroundColor: "transparent",
    borderColor: "rgba(255,255,255,0.22)",
  },

  primaryCtaText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  secondaryCtaText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  rightColumn: {
    flex: 0.82,
    justifyContent: "flex-end",
    alignItems: "flex-end",
    paddingTop: 0,
    paddingBottom: 0,
  },

  rightColumnDesktop: {
    overflow: "visible",
  },

  girlImage: {
    alignSelf: "flex-end",
    marginBottom: 0,
  },

  aboutHeroSection: {
    width: "auto",
    justifyContent: "center",
    overflow: "hidden",
  },

  aboutHeroImage: {
    resizeMode: "cover",
  },

  aboutHeroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(2, 8, 23, 0.14)",
  },

  aboutHeroContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-end",
    paddingRight: 88,
    paddingLeft: 40,
  },

  aboutHeroTitle: {
    color: "#FFFFFF",
    fontSize: 74,
    lineHeight: 82,
    fontWeight: "500",
    textAlign: "right",
  },

  mobileTopArea: {
    position: "relative",
  },

  mobileHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 62,
  },

  mobileHeaderRight: {
    flexDirection: "row",
    alignItems: "center",
  },

  mobileApplyNowButton: {
    height: 42,
    paddingHorizontal: 22,
    borderRadius: 10,
    backgroundColor: "#1E5EFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  mobileApplyNowText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },

  mobileMenuButton: {
    width: 42,
    height: 42,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.35)",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(4, 12, 35, 0.35)",
  },

  menuIconWrap: {
    width: 18,
    height: 14,
    justifyContent: "space-between",
  },

  menuLine: {
    width: "100%",
    height: 2,
    borderRadius: 2,
    backgroundColor: "#FFFFFF",
  },

  mobileMenuModalRoot: {
    flex: 1,
  },

  mobileMenuBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "transparent",
  },

  mobileMenuPortal: {
    position: "absolute",
    top: 88,
    left: 14,
    right: 14,
    alignItems: "flex-end",
  },

  mobileMenuDropdown: {
    width: 220,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
    backgroundColor: "rgba(5, 14, 38, 0.98)",
    paddingVertical: 10,
    paddingHorizontal: 10,
  },

  mobileMenuItem: {
    minHeight: 44,
    borderRadius: 8,
    justifyContent: "center",
    paddingHorizontal: 12,
  },

  mobileMenuItemActive: {
    backgroundColor: "rgba(73,162,255,0.14)",
    borderWidth: 1,
    borderColor: "rgba(73,162,255,0.30)",
  },

  mobileMenuItemText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },

  mobileMenuItemTextActive: {
    color: "#FFFFFF",
    fontWeight: "800",
  },

  mobileMenuSecondaryButton: {
    marginTop: 8,
    minHeight: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.22)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 12,
  },

  mobileMenuSecondaryButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
    textAlign: "center",
  },

  mobileHeroSection: {
    flex: 1,
    position: "relative",
    paddingTop: 20,
    overflow: "hidden",
  },

  mobileTextBlock: {
    zIndex: 2,
    width: "100%",
    paddingBottom: 150,
  },

  mobileHeroTitle: {
    color: "#FFFFFF",
    fontWeight: "700",
    letterSpacing: -0.4,
    maxWidth: 320,
    marginBottom: 18,
  },

  mobileHeroSubtitle: {
    color: "#FFFFFF",
    fontWeight: "500",
    maxWidth: 185,
    marginBottom: 26,
  },

  mobilePrimaryCta: {
    backgroundColor: "#1E5EFF",
    borderColor: "#1E5EFF",
  },

  mobileSecondaryCta: {
    backgroundColor: "transparent",
    borderColor: "rgba(255,255,255,0.28)",
  },

  mobileCtaStack: {
    width: 138,
    alignItems: "stretch",
  },

  mobileCtaButton: {
    minHeight: 42,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
    marginBottom: 10,
    borderWidth: 1,
  },

  mobilePrimaryCtaText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },

  mobileSecondaryCtaText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 12,
  },

  mobileGirlImage: {
    position: "absolute",
    right: -18,
    bottom: -34,
    zIndex: 1,
  },

  mobileAboutHeroSection: {
    width: "auto",
    justifyContent: "center",
    overflow: "hidden",
  },

  mobileAboutHeroImage: {
    resizeMode: "cover",
  },

  mobileAboutHeroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(2, 8, 23, 0.18)",
  },

  mobileAboutHeroContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 18,
  },

  mobileAboutTitle: {
    color: "#FFFFFF",
    fontSize: 46,
    lineHeight: 52,
    fontWeight: "500",
    textAlign: "center",
  },
});