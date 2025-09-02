import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { COLORS, FONTS, SPACING, BUTTONS, INPUT } from "../theme/theme";
import { auth, db } from "../services/firebase";
import AvatarPicker from "../components/AvatarPicker";
import { useNavigation } from "@react-navigation/native";

const AVATARS = [
  require("../assets/avatar1.png"),
  require("../assets/avatar2.png"),
  require("../assets/avatar3.png"),
];

export default function SignUpScreen() {
  const [nickname, setNickname] = useState("");
  const [parentEmail, setParentEmail] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0]);
  const navigation = useNavigation<any>();

  const handleRegister = async () => {
    if (!nickname || !parentEmail) return alert("Заповніть усі поля");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(parentEmail)) return alert("Введіть коректний email батьків");

    try {
      const password = Math.random().toString(36).slice(-8);
      const userCredential = await createUserWithEmailAndPassword(auth, parentEmail, password);
      await sendEmailVerification(userCredential.user);

      const profileData = {
        nickname,
        parentEmail,
        avatar: selectedAvatar,
        progress: 0,
      };

      await setDoc(doc(db, "users", userCredential.user.uid), profileData);

      alert("Акаунт створено! Лист для підтвердження відправлено на email батьків.");

      // 🔹 Передаємо дані профілю одразу на ProfileScreen
      navigation.navigate("ProfileScreen", {
        uid: userCredential.user.uid,
        profile: profileData,
      });
    } catch (error: any) {
      alert(error.message);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        justifyContent: "center",
        padding: SPACING.lg,
        backgroundColor: COLORS.background,
      }}
    >
      <Text
        style={{
          color: COLORS.textPrimary,
          fontSize: FONTS.large,
          fontWeight: "bold",
          marginBottom: SPACING.lg,
          textAlign: "center",
        }}
      >
        Реєстрація дитини
      </Text>

      <View style={INPUT.container}>
        <TextInput
          style={INPUT.text}
          placeholder="Ім'я або нікнейм дитини"
          placeholderTextColor={COLORS.textSecondary}
          value={nickname}
          onChangeText={setNickname}
        />
      </View>

      <View style={INPUT.container}>
        <TextInput
          style={INPUT.text}
          placeholder="Email батьків"
          placeholderTextColor={COLORS.textSecondary}
          keyboardType="email-address"
          value={parentEmail}
          onChangeText={setParentEmail}
        />
      </View>

      <Text
        style={{
          color: COLORS.textPrimary,
          fontSize: FONTS.medium,
          marginBottom: SPACING.sm,
        }}
      >
        Виберіть аватар:
      </Text>

      <AvatarPicker
        avatars={AVATARS}            // масив з require("../assets/avatarX.png")
        selectedAvatar={selectedAvatar}
        onSelect={setSelectedAvatar} // встановлює вибраний аватар
      />

      <TouchableOpacity style={BUTTONS.primary} onPress={handleRegister}>
        <Text style={BUTTONS.text}>Зареєструватися</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
