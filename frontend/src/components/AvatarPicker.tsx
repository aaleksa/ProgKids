// src/components/AvatarPicker.tsx
import React from "react";
import { View, TouchableOpacity, Image, StyleSheet } from "react-native";
import { COLORS, SPACING, CARD } from "../theme/theme";

interface AvatarPickerProps {
  avatars: any[]; // масив джерел зображень (require)
  selectedAvatar: any; // поточний вибраний аватар
  onSelect: (avatar: any) => void; // callback при виборі аватара
}

export default function AvatarPicker({ avatars, selectedAvatar, onSelect }: AvatarPickerProps) {
  return (
    <View style={styles.container}>
      {avatars.map((avatar, index) => {
        const isSelected = selectedAvatar === avatar;
        return (
          <TouchableOpacity key={index} onPress={() => onSelect(avatar)}>
            <Image
              source={avatar}
              style={[
                CARD.image,
                isSelected && { borderColor: COLORS.accent, borderWidth: 2 },
              ]}
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: SPACING.lg,
  },
});
