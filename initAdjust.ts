import { enviornment } from "@helpers/config"
import { Adjust, AdjustConfig } from "react-native-adjust"

export const AdjustInit = () => {
  const adjustConf = new AdjustConfig(
    enviornment.ADJUST_API_KEY,
    AdjustConfig.EnvironmentProduction,
  )
  Adjust.create(adjustConf)
}

export const unmountAdjustConfig = () => {
  Adjust.componentWillUnmount()
}
