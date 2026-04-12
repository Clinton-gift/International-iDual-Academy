import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Platform,
} from "react-native";
import { Ionicons, FontAwesome, MaterialIcons } from "@expo/vector-icons";
import { useTranslation } from "../Languages/languages";

export default function ContactFloatingButton() {
  const [open, setOpen] = useState(false);
  const { t, currentLang } = useTranslation();

  const phoneNumber = "654459970";
  const whatsappNumber = "659514970";
  const emailAddress = "admissions-cmr@idual-academy.com";

  const actions = useMemo(
    () => [
      {
        key: "whatsapp",
        label: t("academySite.contactFloatingButton.whatsapp"),
        icon: <FontAwesome name="whatsapp" size={20} color="#25D366" />,
        onPress: async () => {
          const message = t("academySite.contactFloatingButton.whatsappMessage");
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
        },
      },
      {
        key: "email",
        label: t("academySite.contactFloatingButton.sendEmail"),
        icon: <MaterialIcons name="email" size={20} color="#49A2FF" />,
        onPress: async () => {
          const subject = t("academySite.contactFloatingButton.emailSubject");
          const mailUrl = `mailto:${emailAddress}?subject=${encodeURIComponent(
            subject
          )}`;
          await Linking.openURL(mailUrl);
        },
      },
      {
        key: "call",
        label: phoneNumber,
        icon: <Ionicons name="call" size={20} color="#49A2FF" />,
        onPress: async () => {
          const callUrl = `tel:${phoneNumber}`;
          await Linking.openURL(callUrl);
        },
      },
    ],
    [t, currentLang]
  );

  const handleActionPress = async (actionFn) => {
    setOpen(false);
    await actionFn?.();
  };

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.wrapper,
        Platform.OS === "web" ? styles.wrapperWeb : styles.wrapperNative,
      ]}
    >
      {open && (
        <View style={styles.menu}>
          {actions.map((action) => (
            <TouchableOpacity
              key={action.key}
              activeOpacity={0.88}
              style={styles.menuItem}
              onPress={() => handleActionPress(action.onPress)}
            >
              <View style={styles.iconWrap}>{action.icon}</View>
              <Text style={styles.menuText}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      <TouchableOpacity
        activeOpacity={0.9}
        style={styles.fab}
        onPress={() => setOpen((prev) => !prev)}
      >
        <Ionicons
          name={open ? "close" : "chatbubble-ellipses"}
          size={24}
          color="#FFFFFF"
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    right: 18,
    top: "50%",
    zIndex: 9999,
    elevation: 9999,
    alignItems: "flex-end",
    transform: [{ translateY: -29 }],
  },

  wrapperWeb: {
    position: "fixed",
  },

  wrapperNative: {
    position: "absolute",
  },

  menu: {
    position: "absolute",
    right: 0,
    bottom: 74,
    minWidth: 230,
    backgroundColor: "rgba(4, 12, 35, 0.96)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 10,
    shadowColor: "#000000",
    shadowOpacity: 0.22,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 50,
    borderRadius: 12,
    paddingHorizontal: 12,
    marginVertical: 4,
    backgroundColor: "rgba(255,255,255,0.04)",
  },

  iconWrap: {
    width: 30,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  menuText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },

  fab: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#1E5EFF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000000",
    shadowOpacity: 0.28,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 12,
  },
});