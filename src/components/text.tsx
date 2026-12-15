import { Text, TextProps, StyleSheet } from 'react-native';

export function AppText({ style, ...props }: TextProps) {
  return <Text style={[styles.defaultText, style]} {...props} />;
}

export function BoldText({ style, ...props }: TextProps) {
    return <Text style={[styles.defaultText, style]} {...props} />;
  }

const styles = StyleSheet.create({
  defaultText: {
    fontFamily: 'Poppins-Regular',
  },
  boldText: {
    fontFamily: 'Poppins-Bold',
  },
});
