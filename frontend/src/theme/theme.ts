import { ViewStyle, TextStyle, ImageStyle } from "react-native";

export const COLORS = {
  background: '#0B0D17', // космос
  primary: '#FFD700', // жовта яскрава кнопка
  secondary: '#00FFF0', // акценти
  textPrimary: '#FFFFFF', // основний текст
  textSecondary: '#A0A0A0', // менш важливий текст
  cardBackground: '#1A1C2B', // фон карток/аватарів
  success: '#4CAF50', // для правильних рішень
  accent: '#FF6F61', // активні елементи
};

export const FONTS = {
  large: 24,
  medium: 18,
  small: 14,
  input: 20,
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const BUTTONS: { primary: ViewStyle; text: TextStyle } = {
  primary: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: COLORS.background,
    fontSize: FONTS.large,
    fontWeight: "bold",
  },
};

export const INPUT: {
  container: ViewStyle;
  text: TextStyle;
  icon: TextStyle;
} = {
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.cardBackground,
    padding: SPACING.sm,
    borderRadius: 12,
    marginVertical: SPACING.sm,
  },
  text: {
    color: COLORS.textPrimary,
    fontSize: FONTS.input,
    marginLeft: SPACING.sm,
    flex: 1,
  },
  icon: {
    fontSize: 24,
  },
};

export const CARD: {
  container: ViewStyle;
  image: ImageStyle;
  label: TextStyle;
} = {
  container: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    padding: SPACING.md,
    margin: SPACING.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: SPACING.sm,
  },
  label: {
    color: COLORS.textPrimary,
    fontSize: FONTS.medium,
    fontWeight: "bold",
  },
};

export const LESSON = {
  container: {
    flex: 1,
    padding: SPACING.lg,
    backgroundColor: COLORS.background,
  },
  heroAnimation: {
    width: 150,
    height: 150,
    alignSelf: 'center',
    marginVertical: SPACING.lg,
  },
  lessonText: {
    color: COLORS.textPrimary,
    fontSize: FONTS.medium,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  actionButton: BUTTONS.primary,
};

export const GAME = {
  map: {
    backgroundColor: COLORS.cardBackground,
    padding: SPACING.sm,
    borderRadius: 12,
  },
  hero: {
    width: 40,
    height: 40,
  },
  dragDropBlock: {
    backgroundColor: COLORS.secondary,
    padding: SPACING.sm,
    borderRadius: 8,
    margin: SPACING.xs,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dragDropText: {
    color: COLORS.background,
    fontWeight: 'bold',
  },
  runButton: BUTTONS.primary,
};

export const PROGRESS = {
  container: {
    flex: 1,
    padding: SPACING.lg,
    backgroundColor: COLORS.background,
  },
  worldMap: {
    width: '100%',
    height: 300,
    marginBottom: SPACING.lg,
  },
  badge: {
    fontSize: FONTS.medium,
    marginHorizontal: SPACING.sm,
  },
  nextButton: BUTTONS.primary,
};

