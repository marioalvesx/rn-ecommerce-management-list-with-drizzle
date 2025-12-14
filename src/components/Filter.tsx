import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native";

type Props = TouchableOpacityProps & {
  title: string;
  isSelected?: boolean;
};

export function Filter({ title, isSelected = false, ...rest }: Props) {
  return (
    <TouchableOpacity
      style={[styles.container, isSelected && styles.isSelected]}
      {...rest}
    >
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
}

export const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#c5c5c5",
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
  },
  isSelected: {
    borderColor: "#3801dc",
  },
});
