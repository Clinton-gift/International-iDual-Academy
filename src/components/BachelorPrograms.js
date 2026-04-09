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

const womanImage = require("../../assets/womanimage.webp");
const Bachelorimg1 = require("../../assets/Bachelorimg1.webp");
const Bachelorimg2 = require("../../assets/Bachelorimg2.webp");
const Bachelorimg3 = require("../../assets/Bachelorimg3.webp");

const Baimg2 = require("../../assets/Baimg2.webp");
const Baimg3 = require("../../assets/Baimg3.webp");
const Baimg4 = require("../../assets/Baimg4.webp");
const Baimg5 = require("../../assets/Baimg5.webp");
const Baimg6 = require("../../assets/Baimg6.webp");
const Baimg7 = require("../../assets/Baimg7.webp");

const bachelorData = {
  leftGroup: [
    {
      title: "BSc Computer Science with AI - 180 ECTS credits",
      image: Bachelorimg1,
      description:
        "Future-ready tech degrees enhanced with Artificial Intelligence.",
      bullets: [
        "Combine Computer Science with Artificial Intelligence.",
        "Career-focused teaching by industry-experienced professors.",
        "Three pathways available",
      ],
      buttonText: "Explore Programmes",
    },
    {
      title: "B.Sc. Computer Science - 180 ECTS credits",
      image: Bachelorimg2,
      description:
        "Build strong foundations in software, systems, and modern computing.",
      bullets: [
        "Broad computer science curriculum.",
        "180 ECTS credits.",
        "Designed for versatile tech careers.",
      ],
      buttonText: "Explore Programmes",
    },
    {
      title: "B.Sc. Computer Science with Data Science - 180 ECTS credits",
      image: Bachelorimg3,
      description:
        "Blend core computer science with data-driven analysis and decision-making.",
      bullets: [
        "Learn computing with data science focus.",
        "180 ECTS credits.",
        "Ideal for analytics and AI pathways.",
      ],
      buttonText: "Explore Programmes",
    },
  ],
  rightGroup: [
    {
      title: "B.A. Business Administration - 180 ECTS credits",
      image: womanImage,
      description:
        "A strong business foundation for management, strategy, and leadership.",
      bullets: [
        "General business administration pathway.",
        "180 ECTS credits.",
        "Built for tomorrow’s business leaders.",
      ],
      buttonText: "Explore Programmes",
    },
    {
      title: "B.A. Business Administration with AI - 180 ECTS credits",
      image: Baimg2,
      description:
        "Combine business knowledge with the growing impact of artificial intelligence.",
      bullets: [
        "Business administration with AI focus.",
        "180 ECTS credits.",
        "Designed for digital business futures.",
      ],
      buttonText: "Explore Programmes",
    },
    {
      title:
        "B.A. Business Administration with Business Analytics - 180 ECTS credits",
      image: Baimg3,
      description:
        "Learn how to use business data for planning, strategy, and smarter decisions.",
      bullets: [
        "Business administration with analytics focus.",
        "180 ECTS credits.",
        "Great for data-driven business roles.",
      ],
      buttonText: "Explore Programmes",
    },
    {
      title:
        "B.A. Business Administration with Entrepreneurship - 180 ECTS credits",
      image: Baimg4,
      description:
        "Develop the mindset and skills needed to build, launch, and grow ventures.",
      bullets: [
        "Entrepreneurship-focused business degree.",
        "180 ECTS credits.",
        "Ideal for founders and innovators.",
      ],
      buttonText: "Explore Programmes",
    },
    {
      title:
        "B.A. Business Administration with International Management - 180 ECTS credits",
      image: Baimg5,
      description:
        "Prepare for leadership and management in global and cross-border business contexts.",
      bullets: [
        "International management specialisation.",
        "180 ECTS credits.",
        "Built for global business careers.",
      ],
      buttonText: "Explore Programmes",
    },
    {
      title: "B.A. Business Administration with Logistics - 180 ECTS credits",
      image: Baimg6,
      description:
        "Focus on operations, supply chains, transport systems, and business efficiency.",
      bullets: [
        "Logistics-focused business pathway.",
        "180 ECTS credits.",
        "Strong fit for supply chain careers.",
      ],
      buttonText: "Explore Programmes",
    },
    {
      title:
        "B.A. Business Administration with Organisational Development and Change - 180 ECTS credits",
      image: Baimg7,
      description:
        "Learn how to lead transformation, organisational improvement, and change processes.",
      bullets: [
        "Organisational change specialisation.",
        "180 ECTS credits.",
        "Designed for modern leadership roles.",
      ],
      buttonText: "Explore Programmes",
    },
  ],
};

export default function BachelorPrograms({ isMobile, isTablet }) {
  const imageHeight = isMobile ? 150 : 255;

  const [leftIndex, setLeftIndex] = useState(0);
  const [leftCardWidth, setLeftCardWidth] = useState(0);
  const [rightIndex, setRightIndex] = useState(0);
  const [rightCardWidth, setRightCardWidth] = useState(0);

  const leftScrollRef = useRef(null);
  const rightScrollRef = useRef(null);

  const leftSlidesCount = bachelorData.leftGroup.length;
  const rightSlidesCount = bachelorData.rightGroup.length;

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
              key={`slide-${index}`}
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
              key={`dot-${index}`}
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
        data: bachelorData.leftGroup,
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
      })}

      {renderCarouselCard({
        data: bachelorData.rightGroup,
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