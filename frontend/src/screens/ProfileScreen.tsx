import React, { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { COLORS, FONTS, SPACING, CARD } from "../theme/theme";
import { RouteProp, useRoute } from "@react-navigation/native";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../services/firebase";

type ProfileScreenRouteProp = RouteProp<{ ProfileScreen: { uid: string } }, "ProfileScreen">;

export default function ProfileScreen() {
  const route = useRoute<ProfileScreenRouteProp>();
  const { uid } = route.params;

  const [profile, setProfile] = useState<{ nickname: string; avatar: any; progress: number } | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      const docRef = doc(db, "users", uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) setProfile(docSnap.data() as any);
    };
    fetchProfile();
  }, [uid]);

  if (!profile) return <Text style={{ color: COLORS.textPrimary }}>Завантаження...</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Профіль дитини</Text>
      <Image source={profile.avatar} style={CARD.image} />
      <Text style={styles.nickname}>{profile.nickname}</Text>
      <Text style={styles.progress}>Прогрес: {profile.progress}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: "center",
    justifyContent: "center",
    padding: SPACING.lg,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: FONTS.large,
    fontWeight: "bold",
    marginBottom: SPACING.lg,
  },
  nickname: {
    color: COLORS.textPrimary,
    fontSize: FONTS.medium,
    marginTop: SPACING.md,
  },
  progress: {
    color: COLORS.textSecondary,
    fontSize: FONTS.medium,
    marginTop: SPACING.sm,
  },
});
