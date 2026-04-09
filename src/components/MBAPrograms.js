import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Linking,
  Platform,
} from "react-native";

const MBAimg1 = require("../../assets/MBAimg1.webp");
const MBAimg2 = require("../../assets/MBAimg2.webp");
const MBAimg3 = require("../../assets/MBAimg3.webp");
const MBAimg4 = require("../../assets/MBAimg4.webp");
const MBAimg5 = require("../../assets/MBAimg5.webp");
const MBAimg6 = require("../../assets/MBAimg6.webp");
const MBAimg7 = require("../../assets/MBAimg7.webp");
const MBAimg8 = require("../../assets/MBAimg8.webp");
const MBAimg9 = require("../../assets/MBAimg9.webp");
const MBAimg10 = require("../../assets/MBAimg10.webp");
const MBAimg11 = require("../../assets/MBAimg11.webp");
const MBAimg12 = require("../../assets/MBAimg12.webp");

const mbaData = {
  leftGroup: [
    {
      title: "MBA - Master of Business Administration - 90 ECTS credits",
      image: MBAimg1,
      description:
        "A comprehensive MBA designed to strengthen leadership, strategy, and business decision-making.",
      bullets: [
        "Comprehensive MBA pathway.",
        "90 ECTS credits.",
        "Built for future business leaders.",
      ],
      buttonText: "Explore Programmes",
    },
    {
      title: "MBA - One-year MBA - 60 ECTS credits",
      image: MBAimg2,
      description:
        "An accelerated MBA option for focused postgraduate business development.",
      bullets: [
        "Accelerated one-year MBA route.",
        "60 ECTS credits.",
        "Ideal for fast-track professional growth.",
      ],
      buttonText: "Explore Programmes",
    },
  ],
  rightGroup: [
    {
      title:
        "MBA - Masters of Business Administration with Artificial Intelligence - 90 ECTS credits",
      image: MBAimg3,
      description:
        "Combine MBA-level business leadership with the growing impact of artificial intelligence.",
      bullets: [
        "MBA with AI specialisation.",
        "90 ECTS credits.",
        "Designed for digital business leadership.",
      ],
      buttonText: "Explore Programmes",
    },
    {
      title:
        "MBA - Master of Business Administration with Business Analytics - 90 ECTS credits",
      image: MBAimg4,
      description:
        "Develop management skills with strong analytical thinking for modern business decisions.",
      bullets: [
        "MBA with Business Analytics focus.",
        "90 ECTS credits.",
        "Built for data-driven leadership roles.",
      ],
      buttonText: "Explore Programmes",
    },
    {
      title:
        "MBA -Master of Business Administration with Engineering Management- 90 ECTS credits",
      image: MBAimg5,
      description:
        "Blend business administration with engineering leadership, operations, and project oversight.",
      bullets: [
        "MBA with Engineering Management pathway.",
        "90 ECTS credits.",
        "Strong fit for technical leadership careers.",
      ],
      buttonText: "Explore Programmes",
    },
    {
      title:
        "MBA - Master of Business Administration with Finance & Accounting - 90 ECTS credits",
      image: MBAimg6,
      description:
        "Strengthen financial, accounting, and strategic management skills at MBA level.",
      bullets: [
        "MBA with Finance & Accounting focus.",
        "90 ECTS credits.",
        "Designed for finance leadership roles.",
      ],
      buttonText: "Explore Programmes",
    },
    {
      title:
        "MBA - Master of Business Administration with Healthcare Management - 90 ECTS credits",
      image: MBAimg7,
      description:
        "Prepare for leadership in healthcare systems, operations, and service management.",
      bullets: [
        "MBA with Healthcare Management pathway.",
        "90 ECTS credits.",
        "Ideal for health sector leadership.",
      ],
      buttonText: "Explore Programmes",
    },
    {
      title:
        "MBA - Master of Business Administration with Human Resource Management - 90 ECTS credits",
      image: MBAimg8,
      description:
        "Develop leadership skills in people management, organisational development, and HR strategy.",
      bullets: [
        "MBA with HR Management specialisation.",
        "90 ECTS credits.",
        "Built for people and culture leadership.",
      ],
      buttonText: "Explore Programmes",
    },
    {
      title:
        "MBA - Master of Business Administration with International Management - 90 ECTS credits",
      image: MBAimg9,
      description:
        "Build business leadership skills for international markets, strategy, and global operations.",
      bullets: [
        "MBA with International Management focus.",
        "90 ECTS credits.",
        "Designed for global business careers.",
      ],
      buttonText: "Explore Programmes",
    },
    {
      title:
        "MBA - Master of Business Administration with IT Management - 90 ECTS credits",
      image: MBAimg10,
      description:
        "Combine executive business education with technology management and IT strategy.",
      bullets: [
        "MBA with IT Management pathway.",
        "90 ECTS credits.",
        "Strong fit for digital transformation roles.",
      ],
      buttonText: "Explore Programmes",
    },
    {
      title:
        "MBA - Master of Business Administration with Organisational Psychology - 90 ECTS credits",
      image: MBAimg11,
      description:
        "Learn to lead organisations through people insight, behaviour, and workplace strategy.",
      bullets: [
        "MBA with Organisational Psychology focus.",
        "90 ECTS credits.",
        "Built for leadership and people strategy roles.",
      ],
      buttonText: "Explore Programmes",
    },
    {
      title:
        "MBA - Master of Business Administration with Supply Chain Management - 90 ECTS credits",
      image: MBAimg12,
      description:
        "Focus on business leadership in supply chains, operations, logistics, and efficiency.",
      bullets: [
        "MBA with Supply Chain Management pathway.",
        "90 ECTS credits.",
        "Ideal for operations and logistics leadership.",
      ],
      buttonText: "Explore Programmes",
    },
  ],
};

export default function MBAPrograms({ isMobile, isTablet }) {
  const imageHeight = isMobile ? 150 : 255;

  const [leftIndex, setLeftIndex] = useState(0);
  const [leftCardWidth, setLeftCardWidth] = useState(0);
  const [rightIndex, setRightIndex] = useState(0);
  const [rightCardWidth, setRightCardWidth] = useState(0);

  const leftScrollRef = useRef(null);
  const rightScrollRef = useRef(null);

  const leftSlidesCount = mbaData.leftGroup.length;
  const rightSlidesCount = mbaData.rightGroup.length;

  const hasLeftPrev = leftIndex > 0;
  const hasLeftNext = leftIndex < leftSlidesCount - 1;
  const hasRightPrev = rightIndex > 0;
  const hasRightNext = rightIndex < rightSlidesCount - 1;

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

  useEffect(() => {
    setLeftIndex(0);
    setRightIndex(0);

    requestAnimationFrame(() => {
      leftScrollRef.current?.scrollTo({ x: 0, animated: false });
      rightScrollRef.current?.scrollTo({ x: 0, animated: false });
    });
  }, []);

  useEffect(() => {
    if (leftCardWidth > 0) {
      requestAnimationFrame(() => {
        leftScrollRef.current?.scrollTo({
          x: leftIndex * leftCardWidth,
          animated: false,
        });
      });
    }
  }, [leftCardWidth, leftIndex]);

  useEffect(() => {
    if (rightCardWidth > 0) {
      requestAnimationFrame(() => {
        rightScrollRef.current?.scrollTo({
          x: rightIndex * rightCardWidth,
          animated: false,
        });
      });
    }
  }, [rightCardWidth, rightIndex]);

  const scrollLeftToIndex = (nextIndex) => {
    if (!leftCardWidth) return;

    const safeIndex = Math.max(0, Math.min(nextIndex, leftSlidesCount - 1));

    leftScrollRef.current?.scrollTo({
      x: safeIndex * leftCardWidth,
      animated: true,
    });

    setLeftIndex(safeIndex);
  };

  const scrollRightToIndex = (nextIndex) => {
    if (!rightCardWidth) return;

    const safeIndex = Math.max(0, Math.min(nextIndex, rightSlidesCount - 1));

    rightScrollRef.current?.scrollTo({
      x: safeIndex * rightCardWidth,
      animated: true,
    });

    setRightIndex(safeIndex);
  };

  const handleLeftMomentumEnd = (event) => {
    const visibleWidth =
      event.nativeEvent.layoutMeasurement.width || leftCardWidth || 1;

    const nextIndex = Math.round(
      event.nativeEvent.contentOffset.x / visibleWidth
    );

    setLeftIndex(nextIndex);
  };

  const handleRightMomentumEnd = (event) => {
    const visibleWidth =
      event.nativeEvent.layoutMeasurement.width || rightCardWidth || 1;

    const nextIndex = Math.round(
      event.nativeEvent.contentOffset.x / visibleWidth
    );

    setRightIndex(nextIndex);
  };

  const renderCardContent = (card) => (
    <>
      <View style={styles.cardImageWrap}>
        <Image
          source={card.image}
          resizeMode="cover"
          style={[styles.cardImage, isMobile && styles.cardImageMobile]}
        />
      </View>

      <View
        style={[
          styles.cardBody,
          !isMobile && styles.cardBodyDesktop,
          isTablet && styles.cardBodyTablet,
          isMobile && styles.cardBodyMobile,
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
            styles.cardDescription,
            isTablet && styles.cardDescriptionTablet,
            isMobile && styles.cardDescriptionMobile,
          ]}
        >
          {card.description}
        </Text>

        {!!card.bullets.length && (
          <View style={styles.bulletsWrap}>
            {card.bullets.map((item) => (
              <View key={item} style={styles.bulletRow}>
                <Text
                  style={[
                    styles.bulletCheck,
                    isMobile && styles.bulletCheckMobile,
                  ]}
                >
                  ✓
                </Text>
                <Text
                  style={[
                    styles.bulletText,
                    isMobile && styles.bulletTextMobile,
                  ]}
                >
                  {item}
                </Text>
              </View>
            ))}
          </View>
        )}

        <TouchableOpacity
          activeOpacity={0.85}
          style={[styles.actionButton, isMobile && styles.actionButtonMobile]}
          onPress={openWhatsApp}
        >
          <Text
            style={[
              styles.actionButtonText,
              isMobile && styles.actionButtonTextMobile,
            ]}
          >
            {card.buttonText}
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );

  const renderCarouselCard = ({
    data,
    scrollRef,
    cardWidth,
    setCardWidth,
    currentIndex,
    onMomentumEnd,
    onPressPrev,
    onPressNext,
    hasPrev,
    hasNext,
    dotsCount,
    keyPrefix,
  }) => {
    return (
      <View
        style={[
          styles.card,
          styles.carouselCard,
          !isMobile && styles.cardDesktop,
          isTablet && styles.cardTablet,
          isMobile && styles.cardMobile,
        ]}
        onLayout={(event) => {
          const nextWidth = event.nativeEvent.layout.width;
          if (nextWidth !== cardWidth) {
            setCardWidth(nextWidth);
          }
        }}
      >
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          bounces={false}
          nestedScrollEnabled
          scrollEventThrottle={16}
          decelerationRate="fast"
          onMomentumScrollEnd={onMomentumEnd}
        >
          {data.map((card, index) => (
            <View
              key={`${keyPrefix}-slide-${index}`}
              style={[
                styles.carouselSlide,
                cardWidth ? { width: cardWidth } : styles.carouselSlideFallback,
              ]}
            >
              {renderCardContent(card)}
            </View>
          ))}
        </ScrollView>

        <View
          pointerEvents="box-none"
          style={[styles.carouselControlsLayer, { height: imageHeight }]}
        >
          {hasPrev && (
            <TouchableOpacity
              activeOpacity={0.85}
              style={[
                styles.carouselArrow,
                styles.carouselArrowLeft,
                isMobile && styles.carouselArrowMobile,
              ]}
              onPress={onPressPrev}
            >
              <Text
                style={[
                  styles.carouselArrowText,
                  isMobile && styles.carouselArrowTextMobile,
                ]}
              >
                ‹
              </Text>
            </TouchableOpacity>
          )}

          {hasNext && (
            <TouchableOpacity
              activeOpacity={0.85}
              style={[
                styles.carouselArrow,
                styles.carouselArrowRight,
                isMobile && styles.carouselArrowMobile,
              ]}
              onPress={onPressNext}
            >
              <Text
                style={[
                  styles.carouselArrowText,
                  isMobile && styles.carouselArrowTextMobile,
                ]}
              >
                ›
              </Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.paginationRow}>
          {Array.from({ length: dotsCount }).map((_, index) => (
            <View
              key={`${keyPrefix}-dot-${index}`}
              style={[
                styles.paginationDot,
                currentIndex === index && styles.paginationDotActive,
              ]}
            />
          ))}
        </View>
      </View>
    );
  };

  return (
    <View style={[styles.cardsRow, isMobile && styles.cardsColumn]}>
      {renderCarouselCard({
        data: mbaData.leftGroup,
        scrollRef: leftScrollRef,
        cardWidth: leftCardWidth,
        setCardWidth: setLeftCardWidth,
        currentIndex: leftIndex,
        onMomentumEnd: handleLeftMomentumEnd,
        onPressPrev: () => scrollLeftToIndex(leftIndex - 1),
        onPressNext: () => scrollLeftToIndex(leftIndex + 1),
        hasPrev: hasLeftPrev,
        hasNext: hasLeftNext,
        dotsCount: leftSlidesCount,
        keyPrefix: "mba-left",
      })}

      {renderCarouselCard({
        data: mbaData.rightGroup,
        scrollRef: rightScrollRef,
        cardWidth: rightCardWidth,
        setCardWidth: setRightCardWidth,
        currentIndex: rightIndex,
        onMomentumEnd: handleRightMomentumEnd,
        onPressPrev: () => scrollRightToIndex(rightIndex - 1),
        onPressNext: () => scrollRightToIndex(rightIndex + 1),
        hasPrev: hasRightPrev,
        hasNext: hasRightNext,
        dotsCount: rightSlidesCount,
        keyPrefix: "mba-right",
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  cardsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "stretch",
    gap: 16,
  },

  cardsColumn: {
    flexDirection: "column",
    gap: 14,
    justifyContent: "flex-start",
    alignItems: "stretch",
  },

  card: {
    borderRadius: 16,
    borderWidth: 1.3,
    borderColor: "rgba(105, 177, 255, 0.75)",
    overflow: "hidden",
    backgroundColor: "rgba(8, 20, 79, 0.45)",
    shadowColor: "#65B4FF",
    shadowOpacity: 0.28,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 10,
    elevation: 8,
  },

  cardDesktop: {
    flex: 1,
  },

  cardTablet: {
    minHeight: 520,
  },

  cardMobile: {
    width: "100%",
    borderRadius: 14,
    flexGrow: 0,
    flexShrink: 0,
    alignSelf: "stretch",
  },

  carouselCard: {
    position: "relative",
    paddingBottom: 16,
  },

  carouselSlide: {
    overflow: "hidden",
  },

  carouselSlideFallback: {
    width: "100%",
  },

  cardImageWrap: {
    width: "100%",
    overflow: "hidden",
  },

  carouselControlsLayer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 20,
  },

  carouselArrow: {
    position: "absolute",
    bottom: 16,
    width: 52,
    height: 74,
    borderRadius: 14,
    backgroundColor: "rgba(7, 48, 170, 0.82)",
    borderWidth: 1,
    borderColor: "rgba(105, 177, 255, 0.75)",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#65B4FF",
    shadowOpacity: 0.35,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 10,
    elevation: 10,
  },

  carouselArrowLeft: {
    left: 16,
  },

  carouselArrowRight: {
    right: 16,
  },

  carouselArrowMobile: {
    width: 40,
    height: 58,
    borderRadius: 12,
    bottom: 12,
  },

  carouselArrowText: {
    color: "#BFE2FF",
    fontSize: 34,
    lineHeight: 36,
    fontWeight: "700",
    marginTop: -2,
  },

  carouselArrowTextMobile: {
    fontSize: 28,
    lineHeight: 30,
  },

  cardImage: {
    width: "100%",
    height: 255,
  },

  cardImageMobile: {
    height: 150,
  },

  cardBody: {
    paddingHorizontal: 28,
    paddingTop: 14,
    paddingBottom: 16,
    backgroundColor: "rgba(8, 18, 70, 0.72)",
  },

  cardBodyDesktop: {
    minHeight: 255,
  },

  cardBodyTablet: {
    minHeight: 255,
    paddingHorizontal: 22,
  },

  cardBodyMobile: {
    minHeight: 0,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 18,
  },

  cardTitle: {
    color: "#FFFFFF",
    fontSize: 24,
    lineHeight: 31,
    fontWeight: "700",
    marginBottom: 10,
  },

  cardTitleTablet: {
    fontSize: 24,
    lineHeight: 32,
  },

  cardTitleMobile: {
    fontSize: 17,
    lineHeight: 22,
    marginBottom: 8,
  },

  cardDescription: {
    color: "rgba(255,255,255,0.94)",
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 12,
  },

  cardDescriptionTablet: {
    fontSize: 16,
    lineHeight: 26,
  },

  cardDescriptionMobile: {
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 8,
  },

  bulletsWrap: {
    marginBottom: 8,
  },

  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 7,
  },

  bulletCheck: {
    color: "#49F0EC",
    fontSize: 20,
    lineHeight: 22,
    marginRight: 10,
    fontWeight: "700",
  },

  bulletCheckMobile: {
    fontSize: 16,
    lineHeight: 18,
    marginRight: 8,
  },

  bulletText: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 13,
    lineHeight: 20,
  },

  bulletTextMobile: {
    fontSize: 12,
    lineHeight: 18,
  },

  actionButton: {
    alignSelf: "flex-start",
    minHeight: 40,
    paddingHorizontal: 18,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(124, 181, 255, 0.65)",
    backgroundColor: "#1658E8",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },

  actionButtonMobile: {
    minHeight: 34,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignSelf: "center",
    marginTop: 8,
    marginBottom: 2,
  },

  actionButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },

  actionButtonTextMobile: {
    fontSize: 11,
  },

  paginationRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 14,
    marginBottom: 2,
    gap: 10,
  },

  paginationDot: {
    width: 13,
    height: 13,
    borderRadius: 999,
    backgroundColor: "rgba(162, 176, 255, 0.42)",
  },

  paginationDotActive: {
    backgroundColor: "#7EC3FF",
    transform: [{ scale: 1.08 }],
  },
});