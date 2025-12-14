import { StyleSheet, TextInput, TextInputProps } from "react-native";

export function Input({ ...rest }: TextInputProps) {
  return <TextInput style={styles.input} {...rest} />;
}

const styles = StyleSheet.create({
  input: {
    height: 48,
    borderRadius: 8,
    borderColor: "#c5c5c5",
    borderWidth: 1,
    padding: 16,
  },
});
