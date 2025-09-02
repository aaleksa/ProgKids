import React, { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet, ActivityIndicator } from "react-native";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../services/firebase";
import { COLORS, FONTS, SPACING, CARD } from "../theme/theme";
import { RouteProp, useRoute } from "@react-navigation/native";

type ProfileScreenRouteProp = RouteProp<{ ProfileScreen: { uid: string; profile?: any } }, "ProfileScreen">;

export default function ProfileScreen() {
  const route = useRoute<ProfileScreenRouteProp>();
  const { uid, profile } = route.params;

  const [profileData, setProfileData] = useState(profile || null);
  const [loading, setLoading] = useState(!profile);

  useEffect(() => {
    if (!profile) {
      const fetchProfile = async () => {
        try {
          const docRef = doc(db, "users", uid);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            setProfileData(docSnap.data());
          } else {
            alert("Профіль не знайдено");
          }
        } catch (error: any) {
          alert(error.message);
        } finally {
          setLoading(false);
        }
      };

      fetchProfile();
    }
  }, [uid, profile]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (!profileData) {
    return (
      <View style={styles.center}>
        <Text style={{ color: COLORS.textPrimary }}>Не вдалося завантажити профіль</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Image source={profileData.avatar} style={CARD.image} />
      <Text style={styles.nickname}>{profileData.nickname}</Text>
      <Text style={styles.email}>Email батьків: {profileData.parentEmail}</Text>
      <Text style={styles.progress}>Прогрес: {profileData.progress}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SPACING.lg,
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
  nickname: {
    color: COLORS.textPrimary,
    fontSize: FONTS.large,
    fontWeight: "bold",
    marginTop: SPACING.md,
  },
  email: {
    color: COLORS.textSecondary,
    fontSize: FONTS.medium,
    marginTop: SPACING.sm,
  },
  progress: {
    color: COLORS.textPrimary,
    fontSize: FONTS.medium,
    marginTop: SPACING.md,
  },
});
