import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Platform,
  Image,
  useWindowDimensions,
} from "react-native";
import { Ionicons, MaterialCommunityIcons, Feather } from "@expo/vector-icons";
import { useTranslation } from "../Languages/languages";

const PHONE_NUMBER = "654459970";
const WHATSAPP_NUMBER = "659514970";
const EMAIL = "admissions-cmr@idual-academy.com";
const ADDRESS = "Afriland First Bank Mvog Bi, Yaoundé, Cameroon";
const LATITUDE = 3.84899;
const LONGITUDE = 11.520647;

export default function Footer() {
  const { width } = useWindowDimensions();
  const { t } = useTranslation();

  const isMobile = width < 768;

  const openWhatsApp = async () => {
    const message = encodeURIComponent(
      t("academySite.footer.whatsappMessage")
    );

    const appUrl = `whatsapp://send?phone=237${WHATSAPP_NUMBER}&text=${message}`;
    const webUrl = `https://wa.me/237${WHATSAPP_NUMBER}?text=${message}`;

    try {
      if (Platform.OS !== "web") {
        const supported = await Linking.canOpenURL(appUrl);
        if (supported) {
          await Linking.openURL(appUrl);
          return;
        }
      }

      await Linking.openURL(webUrl);
    } catch (error) {
      console.log("Could not open WhatsApp", error);
    }
  };

  const openEmail = async () => {
    try {
      await Linking.openURL(`mailto:${EMAIL}`);
    } catch (error) {
      console.log("Could not open email", error);
    }
  };

  const callPhone = async () => {
    try {
      await Linking.openURL(`tel:${PHONE_NUMBER}`);
    } catch (error) {
      console.log("Could not open dialer", error);
    }
  };

  const openDirections = async () => {
    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${LATITUDE},${LONGITUDE}`;

    try {
      await Linking.openURL(googleMapsUrl);
    } catch (error) {
      console.log("Could not open maps", error);
    }
  };

  return (
    <View style={styles.footer}>
      <View style={styles.inner}>
        <View style={styles.brandSection}>
          <View style={[styles.logoRow, isMobile && styles.logoRowMobile]}>
            <Image
              source={require("../../assets/logoicon.webp")}
              style={[styles.logo, isMobile && styles.logoMobile]}
              resizeMode="contain"
            />

            <View style={styles.logoTextBlock}>
              <Text
                style={[
                  styles.brandTitle,
                  isMobile && styles.brandTitleMobile,
                ]}
              >
                {t("academySite.footer.brandTitle")}
              </Text>

              <Text
                style={[
                  styles.brandSubtitle,
                  isMobile && styles.brandSubtitleMobile,
                ]}
              >
                {t("academySite.footer.brandSubtitle")}
              </Text>
            </View>
          </View>

          <View style={styles.contactSection}>
            <Text
              style={[
                styles.sectionTitle,
                isMobile && styles.sectionTitleMobile,
              ]}
            >
              {t("academySite.footer.contact")}
            </Text>

            <View
              style={[
                styles.contactRow,
                isMobile ? styles.contactRowMobile : styles.contactRowDesktop,
              ]}
            >
              <View
                style={[
                  styles.contactItem,
                  isMobile
                    ? styles.contactItemMobile
                    : styles.contactItemDesktop,
                ]}
              >
                <View style={styles.iconWrap}>
                  <Ionicons name="location-outline" size={18} color="#49A2FF" />
                </View>

                <View style={styles.contactTextWrap}>
                  <Text style={styles.contactLabel}>
                    {t("academySite.footer.address")}
                  </Text>
                  <Text style={styles.contactValue}>{ADDRESS}</Text>
                </View>
              </View>

              <TouchableOpacity
                onPress={openDirections}
                activeOpacity={0.85}
                style={[
                  styles.contactItem,
                  isMobile
                    ? styles.contactItemMobile
                    : styles.contactItemDesktop,
                ]}
              >
                <View style={styles.iconWrap}>
                  <Ionicons name="navigate-outline" size={18} color="#49A2FF" />
                </View>

                <View style={styles.contactTextWrap}>
                  <Text style={styles.contactLabel}>
                    {t("academySite.footer.directions")}
                  </Text>
                  <Text style={styles.contactValue}>
                    {t("academySite.footer.openInGoogleMaps")}
                  </Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={callPhone}
                activeOpacity={0.85}
                style={[
                  styles.contactItem,
                  isMobile
                    ? styles.contactItemMobile
                    : styles.contactItemDesktop,
                ]}
              >
                <View style={styles.iconWrap}>
                  <Feather name="phone-call" size={16} color="#49A2FF" />
                </View>

                <View style={styles.contactTextWrap}>
                  <Text style={styles.contactLabel}>
                    {t("academySite.footer.call")}
                  </Text>
                  <Text style={styles.contactValue}>{PHONE_NUMBER}</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={openWhatsApp}
                activeOpacity={0.85}
                style={[
                  styles.contactItem,
                  isMobile
                    ? styles.contactItemMobile
                    : styles.contactItemDesktop,
                ]}
              >
                <View style={styles.iconWrap}>
                  <Ionicons name="logo-whatsapp" size={18} color="#49A2FF" />
                </View>

                <View style={styles.contactTextWrap}>
                  <Text style={styles.contactLabel}>
                    {t("academySite.footer.whatsapp")}
                  </Text>
                  <Text style={styles.contactValue}>{WHATSAPP_NUMBER}</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={openEmail}
                activeOpacity={0.85}
                style={[
                  styles.contactItem,
                  isMobile
                    ? styles.contactItemMobile
                    : styles.contactItemDesktop,
                ]}
              >
                <View style={styles.iconWrap}>
                  <MaterialCommunityIcons
                    name="email-outline"
                    size={18}
                    color="#49A2FF"
                  />
                </View>

                <View style={styles.contactTextWrap}>
                  <Text style={styles.contactLabel}>
                    {t("academySite.footer.email")}
                  </Text>
                  <Text style={styles.contactValue}>{EMAIL}</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.bottomRow}>
          <Text style={styles.copyright}>
            {t("academySite.footer.copyright")}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    backgroundColor: "#03122F",
    paddingTop: 56,
    paddingBottom: 36,
    paddingHorizontal: 24,
    borderTopWidth: 1,
    borderTopColor: "rgba(73,162,255,0.18)",
  },

  inner: {
    width: "100%",
    maxWidth: 1280,
    alignSelf: "center",
  },

  brandSection: {
    width: "100%",
  },

  logoRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    columnGap: 20,
    marginBottom: 34,
  },

  logoRowMobile: {
    flexDirection: "column",
    alignItems: "flex-start",
    rowGap: 14,
    marginBottom: 28,
  },

  logo: {
    width: 150,
    height: 110,
    marginTop: -4,
  },

  logoMobile: {
    width: 130,
    height: 95,
    marginTop: 0,
  },

  logoTextBlock: {
    flex: 1,
    maxWidth: 980,
  },

  brandTitle: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "800",
    marginBottom: 14,
  },

  brandTitleMobile: {
    fontSize: 24,
    lineHeight: 32,
    marginBottom: 10,
  },

  brandSubtitle: {
    color: "rgba(255,255,255,0.82)",
    fontSize: 18,
    lineHeight: 30,
    fontWeight: "400",
    maxWidth: 980,
  },

  brandSubtitleMobile: {
    fontSize: 16,
    lineHeight: 28,
    maxWidth: "100%",
  },

  contactSection: {
    marginTop: 6,
  },

  sectionTitle: {
    color: "#49A2FF",
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 22,
  },

  sectionTitleMobile: {
    fontSize: 20,
    marginBottom: 18,
  },

  contactRow: {
    width: "100%",
  },

  contactRowDesktop: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    columnGap: 16,
    flexWrap: "nowrap",
  },

  contactRowMobile: {
    flexDirection: "column",
    alignItems: "stretch",
    rowGap: 16,
  },

  contactItem: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  contactItemDesktop: {
    flex: 1,
    minWidth: 0,
    marginBottom: 0,
    marginRight: 0,
  },

  contactItemMobile: {
    width: "100%",
  },

  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(73,162,255,0.10)",
    borderWidth: 1,
    borderColor: "rgba(73,162,255,0.22)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    marginTop: 2,
    flexShrink: 0,
  },

  contactTextWrap: {
    flex: 1,
    minWidth: 0,
  },

  contactLabel: {
    color: "#49A2FF",
    fontSize: 14,
    fontWeight: "800",
    marginBottom: 4,
  },

  contactValue: {
    color: "#FFFFFF",
    fontSize: 14,
    lineHeight: 22,
    fontWeight: "500",
  },

  divider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.10)",
    marginTop: 34,
    marginBottom: 22,
  },

  bottomRow: {
    alignItems: "center",
    justifyContent: "center",
  },

  copyright: {
    color: "rgba(255,255,255,0.65)",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 22,
  },
});