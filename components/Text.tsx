import theme from "@styles/Theme"
import { getHeight, getWidth } from "@styles/responsive"
import React from "react"
import { StyleSheet, Text, TextProps } from "react-native"
import { isIos } from "@helpers/UtilsHelper"

// HEADINGS
type HeadingProps = TextProps & { children: React.ReactNode }

export function Heading1(props: HeadingProps) {
  return <Text {...props} style={[textStyles.heading1, props.style]} />
}

export function Heading2(props: HeadingProps) {
  return <Text {...props} style={[textStyles.heading2, props.style]} />
}

export function Heading3(props: HeadingProps) {
  return <Text {...props} style={[textStyles.heading3, props.style]} />
}

export function Heading4(props: HeadingProps) {
  return <Text {...props} style={[textStyles.heading4, props.style]} />
}

export function Heading5(props: HeadingProps) {
  return <Text {...props} style={[textStyles.heading5, props.style]} />
}
export function Heading6(props: HeadingProps) {
  return <Text {...props} style={[textStyles.heading6, props.style]} />
}
export function Heading18(props: HeadingProps) {
  return <Text {...props} style={[textStyles.heading18, props.style]} />
}
export function Heading20(props: HeadingProps) {
  return <Text {...props} style={[textStyles.heading20, props.style]} />
}
export function Heading22(props: HeadingProps) {
  return <Text {...props} style={[textStyles.heading22, props.style]} />
}
export function Heading25(props: HeadingProps) {
  return <Text {...props} style={[textStyles.heading25, props.style]} />
}
export function Heading27Bold(props: HeadingProps) {
  return <Text {...props} style={[textStyles.heading27Bold, props.style]} />
}
export function Heading30Bold(props: HeadingProps) {
  return <Text {...props} style={[textStyles.heading30Bold, props.style]} />
}
export function Heading40Bold(props: HeadingProps) {
  return <Text {...props} style={[textStyles.heading40Bold, props.style]} />
}
// BODY

type BodyProps = TextProps & { children: React.ReactNode }

export function Body20(props: BodyProps) {
  return <Text {...props} style={[textStyles.body20, props.style]} />
}

export function Body20Bold(props: BodyProps) {
  return <Text {...props} style={[textStyles.body20Bold, props.style]} />
}

export function Body17(props: BodyProps) {
  return <Text {...props} style={[textStyles.body17, props.style]} />
}

export function Body17Bold(props: BodyProps) {
  return <Text {...props} style={[textStyles.body17Bold, props.style]} />
}
export function Body16(props: BodyProps) {
  return <Text {...props} style={[textStyles.body17, props.style]} />
}

export function Body16Bold(props: BodyProps) {
  return <Text {...props} style={[textStyles.body16Bold, props.style]} />
}
export function Body15(props: BodyProps) {
  return <Text {...props} style={[textStyles.body15, props.style]} />
}

export function Body15Bold(props: BodyProps) {
  return <Text {...props} style={[textStyles.body15Bold, props.style]} />
}
export function Body14(props: BodyProps) {
  return <Text {...props} style={[textStyles.body14, props.style]} />
}
export function Body13(props: BodyProps) {
  return <Text {...props} style={[textStyles.body13, props.style]} />
}

export function Body11(props: BodyProps) {
  return <Text {...props} style={[textStyles.body11, props.style]} />
}

// LABEL

type LabelProps = TextProps & { children: React.ReactNode }
export function Label50(props: LabelProps) {
  return <Text {...props} style={[textStyles.label50, props.style]} />
}
export function Label22(props: LabelProps) {
  return <Text {...props} style={[textStyles.label22, props.style]} />
}
export function Label19(props: LabelProps) {
  return <Text {...props} style={[textStyles.label19, props.style]} />
}
export function Label19Bold(props: LabelProps) {
  return <Text {...props} style={[textStyles.label19Bold, props.style]} />
}
export function Label17(props: LabelProps) {
  return <Text {...props} style={[textStyles.label17, props.style]} />
}
export function Label17Bold(props: LabelProps) {
  return <Text {...props} style={[textStyles.label17Bold, props.style]} />
}
export function Label16Bold(props: LabelProps) {
  return <Text {...props} style={[textStyles.label16Bold, props.style]} />
}
export function Label15(props: LabelProps) {
  return <Text {...props} style={[textStyles.label15, props.style]} />
}
export function Label15Bold(props: LabelProps) {
  return <Text {...props} style={[textStyles.label15Bold, props.style]} />
}
export function Label15Light(props: LabelProps) {
  return <Text {...props} style={[textStyles.label15Light, props.style]} />
}
export function Label14(props: LabelProps) {
  return <Text {...props} style={[textStyles.label14, props.style]} />
}
export function Label14Bold(props: LabelProps) {
  return <Text {...props} style={[textStyles.label14Bold, props.style]} />
}
export function Label14Light(props: LabelProps) {
  return <Text {...props} style={[textStyles.label14Light, props.style]} />
}
export function Label13(props: LabelProps) {
  return <Text {...props} style={[textStyles.label13, props.style]} />
}
export function Label13Light(props: LabelProps) {
  return <Text {...props} style={[textStyles.label13Light, props.style]} />
}
export function Label13Bold(props: LabelProps) {
  return <Text {...props} style={[textStyles.label13Bold, props.style]} />
}
export function Label12(props: LabelProps) {
  return <Text {...props} style={[textStyles.label12, props.style]} />
}
export function Label12Light(props: LabelProps) {
  return <Text {...props} style={[textStyles.label12Light, props.style]} />
}
export function Label12Bold(props: LabelProps) {
  return <Text {...props} style={[textStyles.label12Bold, props.style]} />
}
export function Label11(props: LabelProps) {
  return <Text {...props} style={[textStyles.label11, props.style]} />
}
export function Label11Light(props: LabelProps) {
  return <Text {...props} style={[textStyles.label11Light, props.style]} />
}
export function Label10(props: LabelProps) {
  return <Text {...props} style={[textStyles.label10, props.style]} />
}
export function Label10Light(props: LabelProps) {
  return <Text {...props} style={[textStyles.label10, props.style]} />
}
export function Label9Bold(props: LabelProps) {
  return <Text {...props} style={[textStyles.label9Bold, props.style]} />
}
export function Label9(props: LabelProps) {
  return <Text {...props} style={[textStyles.label9, props.style]} />
}
export function Label8(props: LabelProps) {
  return <Text {...props} style={[textStyles.label8, props.style]} />
}
export function Label11Bold(props: LabelProps) {
  return <Text {...props} style={[textStyles.label11Bold, props.style]} />
}
export function Label16(props: LabelProps) {
  return <Text {...props} style={[textStyles.label16, props.style]} />
}
export function Label18(props: LabelProps) {
  return <Text {...props} style={[textStyles.label18, props.style]} />
}
export function Label18Bold(props: LabelProps) {
  return <Text {...props} style={[textStyles.label18Bold, props.style]} />
}
export function Label20Bold(props: LabelProps) {
  return <Text {...props} style={[textStyles.label20Bold, props.style]} />
}
export function Label20(props: LabelProps) {
  return <Text {...props} style={[textStyles.label20, props.style]} />
}
export function Label22Bold(props: LabelProps) {
  return <Text {...props} style={[textStyles.label22Bold, props.style]} />
}
export function Label25Bold(props: LabelProps) {
  return <Text {...props} style={[textStyles.label25Bold, props.style]} />
}
export function Label30Bold(props: LabelProps) {
  return <Text {...props} style={[textStyles.label30Bold, props.style]} />
}
export function Label40Bold(props: LabelProps) {
  return <Text {...props} style={[textStyles.label40Bold, props.style]} />
}
export function ErrorText(props: LabelProps) {
  return <Text {...props} style={[textStyles.erroLabel, props.style]} />
}

export const textStyles = StyleSheet.create({
  heading1: {
    fontSize: isIos() ? 34 : 30,
    color: theme.text.title,
    fontFamily: "Roboto-Bold",
  },
  heading2: {
    fontSize: isIos() ? 28 : 24,
    color: theme.text.title,
    fontFamily: "Roboto-Bold",
  },
  heading3: {
    fontSize: isIos() ? 22 : 19,
    color: theme.text.title,
    fontFamily: "Roboto-Bold",
  },
  heading4: {
    fontSize: isIos() ? 20 : 17.5,
    color: theme.text.title,
    fontFamily: "Roboto-Bold",
  },
  heading5: {
    fontSize: isIos() ? 16 : 14,
    color: theme.text.title,
    fontFamily: "Roboto-Bold",
  },
  heading6: {
    fontSize: isIos() ? 14 : 12,
    color: theme.text.title,
    fontFamily: "Roboto-Bold",
  },
  heading18: {
    fontSize: isIos() ? 18 : 15,
    color: theme.text.title,
    fontFamily: "Roboto-Bold",
  },
  heading20: {
    fontSize: isIos() ? 20 : 16,
    color: theme.text.title,
    fontFamily: "Roboto-Bold",
  },
  heading22: {
    fontSize: isIos() ? 22 : 18,
    color: theme.text.title,
    fontFamily: "Roboto-Bold",
  },
  heading25: {
    fontSize: isIos() ? 25 : 21,
    color: theme.text.title,
    fontFamily: "Roboto-Bold",
  },
  heading27Bold: {
    fontSize: isIos() ? 27 : 24,
    color: theme.text.title,
    fontFamily: "Roboto-Bold",
  },
  heading30Bold: {
    fontSize: isIos() ? 30 : 26,
    color: theme.text.title,
    fontFamily: "Roboto-Bold",
  },
  heading40Bold: {
    fontSize: isIos() ? 40 : 36,
    color: theme.custom.white,
    fontFamily: "Roboto-Bold",
  },
  body20: {
    fontSize: isIos() ? 20 : 17.5,
    color: theme.text.primaryBody,
    fontFamily: "Roboto-Regular",
  },
  body20Bold: {
    fontSize: isIos() ? 20 : 17.5,
    color: theme.text.primaryBody,
    fontFamily: "Roboto-Bold",
  },
  body16: {
    fontSize: isIos() ? 16 : 14,
    color: theme.text.primaryBody,
    fontFamily: "Roboto-Regular",
  },
  body16Bold: {
    fontSize: isIos() ? 16 : 14,
    color: theme.text.primaryBody,
    fontFamily: "Roboto-Bold",
  },
  body17: {
    fontSize: isIos() ? 17 : 15,
    color: theme.text.primaryBody,
    fontFamily: "Roboto-Regular",
  },
  body17Bold: {
    fontSize: isIos() ? 17 : 15,
    color: theme.text.primaryBody,
    fontFamily: "Roboto-Bold",
  },
  body15: {
    fontSize: isIos() ? 15 : 13,
    color: theme.text.primaryBody,
    fontFamily: "Roboto-Regular",
  },
  body15Bold: {
    fontSize: isIos() ? 15 : 13,
    color: theme.text.primaryBody,
    fontFamily: "Roboto-Bold",
  },
  body14: {
    fontSize: isIos() ? 14 : 12,
    fontFamily: "Roboto-Regular",
    color: theme.text.primaryBody,
  },
  body13: {
    fontSize: isIos() ? 13 : 11.5,
    fontFamily: "Roboto-Regular",
    color: theme.text.primaryBody,
  },
  body11: {
    fontSize: isIos() ? 11 : 10,
    fontFamily: "Roboto-Regular",
    color: theme.text.primaryBody,
  },
  label50: {
    fontSize: isIos() ? 50 : 44,
    color: theme.text.label,
    fontFamily: "Roboto-Regular",
  },
  label22: {
    fontSize: isIos() ? 22 : 19,
    color: theme.text.label,
    fontFamily: "Roboto-Regular",
  },
  label19: {
    fontSize: isIos() ? 19 : 17,
    color: theme.text.label,
    fontFamily: "Roboto-Regular",
  },
  label19Bold: {
    fontSize: isIos() ? 19 : 17,
    color: theme.text.label,
    fontFamily: "Roboto-Bold",
  },
  label17: {
    fontSize: isIos() ? 17 : 15,
    color: theme.text.label,
    fontFamily: "Roboto-Regular",
  },
  label17Bold: {
    fontSize: isIos() ? 17 : 15,
    color: theme.text.label,
    fontFamily: "Roboto-Bold",
  },
  label16Bold: {
    fontSize: isIos() ? 16 : 14,
    color: theme.text.label,
    fontFamily: "Roboto-Bold",
  },
  label15: {
    fontSize: isIos() ? 15 : 13,
    color: theme.text.label,
    fontFamily: "Roboto-Regular",
  },
  label15Bold: {
    fontSize: isIos() ? 15 : 13,
    color: theme.text.label,
    fontFamily: "Roboto-Bold",
  },
  label15Light: {
    fontSize: isIos() ? 15 : 13,
    color: theme.text.label,
    fontFamily: "Roboto-Regular",
  },
  label14: {
    fontSize: isIos() ? 14 : 12,
    color: theme.text.label,
    fontFamily: "Roboto-Regular",
  },
  label14Light: {
    fontSize: isIos() ? 14 : 12,
    color: theme.text.label,
    fontFamily: "Roboto-Regular",
  },
  label14Bold: {
    fontSize: isIos() ? 14 : 12,
    color: theme.text.label,
    fontFamily: "Roboto-Bold",
  },
  label22Bold: {
    fontSize: isIos() ? 22 : 18,
    color: theme.text.label,
    fontFamily: "Roboto-Bold",
  },
  label25Bold: {
    fontSize: isIos() ? 24 : 21,
    color: theme.text.label,
    fontFamily: "Roboto-Bold",
  },
  label30Bold: {
    fontSize: isIos() ? 30 : 26,
    color: theme.text.label,
    fontFamily: "Roboto-Bold",
  },
  label40Bold: {
    fontSize: isIos() ? 40 : 36,
    color: theme.text.label,
    fontFamily: "Roboto-Bold",
  },
  label13: {
    fontSize: isIos() ? 13 : 11.5,
    color: theme.text.label,
    fontFamily: "Roboto-Regular",
  },
  label13Light: {
    fontSize: isIos() ? 13 : 11.5,
    color: theme.text.label,
    fontFamily: "Roboto-Regular",
  },
  label12Light: {
    fontSize: isIos() ? 12 : 10.5,
    color: theme.text.label,
    fontFamily: "Roboto-Regular",
  },
  label12Bold: {
    fontSize: isIos() ? 12 : 10.5,
    color: theme.text.label,
    fontFamily: "Roboto-Bold",
  },
  label13Bold: {
    fontSize: isIos() ? 13 : 11.5,
    color: theme.text.label,
    fontFamily: "Roboto-Bold",
  },
  label12: {
    fontSize: isIos() ? 12 : 10.5,
    color: theme.text.label,
    fontFamily: "Roboto-Regular",
  },
  label11Light: {
    fontSize: isIos() ? 11 : 10,
    color: theme.text.label,
    fontFamily: "Roboto-Regular",
  },
  label11: {
    fontSize: isIos() ? 11 : 10,
    color: theme.text.label,
    fontFamily: "Roboto-Regular",
  },
  label10: {
    fontSize: isIos() ? 10 : 9,
    color: theme.text.labelDark,
    fontFamily: "Roboto-Regular",
  },
  label10Light: {
    fontSize: isIos() ? 10 : 9,
    color: theme.text.label,
    fontFamily: "Roboto-Regular",
  },
  label9Bold: {
    fontSize: 9,
    color: theme.text.labelDark,
    fontFamily: "Roboto-Bold",
  },
  label9: {
    fontSize: 9,
    color: theme.text.labelDark,
    fontFamily: "Roboto-Regular",
  },
  label8: {
    fontSize: 8,
    color: theme.text.labelDark,
    fontFamily: "Roboto-Regular",
  },
  label11Bold: {
    fontSize: isIos() ? 11 : 8.5,
    color: theme.text.labelDark,
    fontFamily: "Roboto-Bold",
  },
  label16: { fontSize: 16, color: theme.text.label, fontFamily: "Roboto-Regular" },
  label18: {
    fontSize: 18,
    color: theme.text.label,
    fontFamily: "Roboto-Regular",
  },
  label18Bold: {
    fontSize: 18,
    color: theme.text.label,
    fontFamily: "Roboto-Bold",
  },
  label20Bold: {
    fontSize: isIos() ? 20 : 17.5,
    color: theme.text.label,
    fontFamily: "Roboto-Bold",
  },
  label20: {
    fontSize: isIos() ? 20 : 17.5,
    color: theme.text.label,
    fontFamily: "Roboto-Regular",
  },
  erroLabel: {
    fontSize: isIos() ? 14 : 12,
    color: theme.text.error,
    fontFamily: "Roboto-Regular",
    marginLeft: getWidth(5),
    marginTop: getHeight(0.5),
  },
})
