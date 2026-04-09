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

const Maimg1 = require("../../assets/Maimg1.webp");
const Maimg2 = require("../../assets/Maimg2.webp");
const Maimg3 = require("../../assets/Maimg3.webp");
const Maimg4 = require("../../assets/Maimg4.webp");

const Maimg5 = require("../../assets/Maimg5.webp");
const Maimg6 = require("../../assets/Maimg6.webp");
const Maimg7 = require("../../assets/Maimg7.webp");
const Maimg8 = require("../../assets/Maimg8.webp");

const masterData = {
  leftGroup: [
    {
      title: "M.Sc. Computer Science - 120 ECTS credits",
      image: Maimg1,
      description:
        "Advanced computing studies designed for deeper technical expertise and innovation.",
      bullets: [
        "Core master’s pathway in computer science.",
        "120 ECTS credits.",
        "Built for advanced technical careers.",
      ],
      buttonText: "Explore Programmes",
    },
    {
      title: "M.Sc. Cyber Security - 120 ECTS credits",
      image: Maimg2,
      description:
        "Specialised learning in digital security, threat protection, and modern cyber defence.",
      bullets: [
        "Cyber security-focused master’s pathway.",
        "120 ECTS credits.",
        "Designed for security and risk roles.",
      ],
      buttonText: "Explore Programmes",
    },
    {
      title: "M.A. International Management - 120 ECTS credits",
      image: Maimg3,
      description:
        "Develop global leadership, cross-border business thinking, and strategic management skills.",
      bullets: [
        "International management pathway.",
        "120 ECTS credits.",
        "Built for global leadership careers.",
      ],
      buttonText: "Explore Programmes",
    },
    {
      title: "M.A. International Management - 60 ECTS credits",
      image: Maimg4,
      description:
        "A shorter international management route for advanced professional development.",
      bullets: [
        "Accelerated international management pathway.",
        "60 ECTS credits.",
        "Ideal for focused postgraduate growth.",
      ],
      buttonText: "Explore Programmes",
    },
  ],
  rightGroup: [
    {
      title: "M.Sc. Computer Science - 120 ECTS credits",
      image: Maimg5,
      description:
        "A strong postgraduate route for advanced software, systems, and computing expertise.",
      bullets: [
        "Advanced computer science master’s degree.",
        "120 ECTS credits.",
        "Designed for specialist tech careers.",
      ],
      buttonText: "Explore Programmes",
    },
    {
      title: "M.Sc. Computer Science with AI - 120 ECTS credits",
      image: Maimg6,
      description:
        "Combine advanced computing with artificial intelligence methods and applications.",
      bullets: [
        "Computer science with AI specialisation.",
        "120 ECTS credits.",
        "Strong fit for intelligent systems careers.",
      ],
      buttonText: "Explore Programmes",
    },
    {
      title:
        "M.Sc. Computer Science with Business Analytics - 120 ECTS credits",
      image: Maimg7,
      description:
        "Blend computing knowledge with analytics for business strategy and decision-making.",
      bullets: [
        "Computer science with analytics focus.",
        "120 ECTS credits.",
        "Great for data-driven business technology roles.",
      ],
      buttonText: "Explore Programmes",
    },
    {
      title: "M.Sc. Computer Science with Data Science - 120 ECTS credits",
      image: Maimg8,
      description:
        "Develop advanced skills in computing, data analysis, and data-driven innovation.",
      bullets: [
        "Computer science with data science pathway.",
        "120 ECTS credits.",
        "Ideal for advanced data and AI careers.",
      ],
      buttonText: "Explore Programmes",
    },
  ],
};

export default function MasterPrograms({ isMobile, isTablet }) {
  const imageHeight = isMobile ? 150 : 255;

  const [leftIndex, setLeftIndex] = useState(0);
  const [leftCardWidth, setLeftCardWidth] = useState(0);
  const [rightIndex, setRightIndex] = useState(0);
  const [rightCardWidth, setRightCardWidth] = useState(0);

  const leftScrollRef = useRef(null);
  const rightScrollRef = useRef(null);

  const leftSlidesCount = masterData.leftGroup.length;
  const rightSlidesCount = masterData.rightGroup.length;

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
        data: masterData.leftGroup,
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
        keyPrefix: "master-left",
      })}

      {renderCarouselCard({
        data: masterData.rightGroup,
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
        keyPrefix: "master-right",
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