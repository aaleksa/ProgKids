import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AvatarPicker from "../components/AvatarPicker";
import { handleAuth } from "../services/authService";
import { setUser, setLoading, setError } from "../store/userSlice";
import { useDispatch } from "react-redux";
import { COLORS, FONTS, SPACING, BUTTONS, INPUT } from "../theme/theme";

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
  const dispatch = useDispatch();

  const onSubmit = async () => {
    try {
      dispatch(setLoading(true));

      // Викликаємо handleAuth для логіки авторизації
      const uid = await handleAuth(nickname, parentEmail, selectedAvatar);

      // Записуємо користувача у store
      dispatch(setUser({
        uid,
        nickname,
        parentEmail,
        avatar: selectedAvatar,
        progress: 0,
      }));

      // Переходимо на ProfileScreen
      navigation.navigate("ProfileScreen", { uid });

    } catch (error: any) {
      dispatch(setError(error.message));
      Alert.alert("Повідомлення", error.message);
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

      <Text style={{ color: COLORS.textPrimary, fontSize: FONTS.medium, marginBottom: SPACING.sm }}>
        Виберіть аватар:
      </Text>

      <AvatarPicker
        avatars={AVATARS}
        selectedAvatar={selectedAvatar}
        onSelect={setSelectedAvatar}
      />

      <TouchableOpacity style={BUTTONS.primary} onPress={onSubmit}>
        <Text style={BUTTONS.text}>Зареєструватися / Увійти</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
