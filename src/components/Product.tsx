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

export function Product({ title, isSelected = false, ...rest }: Props) {
  return (
    <TouchableOpacity style={[styles.container]} {...rest}>
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
}

export const styles = StyleSheet.create({
  container: {
    padding: 16,
    width: "100%",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#dedede",
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
  },
});
