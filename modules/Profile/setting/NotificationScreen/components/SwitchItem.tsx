import { styles } from "@styles/NotificationScreenStyles"
import React, { FC } from "react"
import { View, Switch, Text } from "react-native"
export interface SwitchItemProps {
  value: boolean
  onValueChange: () => void
  title: string
}

const SwitchItem: FC<SwitchItemProps> = ({ title, onValueChange, value }) => {
  return (
    <View style={styles.switchContainer}>
      <Text style={styles.switchItemTitle}>{title}</Text>
      <Switch
        trackColor={{ false: "#E8E8EA", true: "#34C759" }}
        thumbColor={"#f4f3f4"}
        ios_backgroundColor="#E8E8EA"
        onValueChange={onValueChange}
        value={value}
      />
    </View>
  )
}

export default SwitchItem
