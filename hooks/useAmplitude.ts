import { Amplitude } from "@amplitude/react-native"
import { enviornment } from "@helpers/config"

export const useAmplitude = () => {
  const ampInstance = Amplitude.getInstance()
  ampInstance.init(`${enviornment.AMPLITUDE_API}`)
  // ampInstance.setServerZone("EU")
  // ampInstance.setUseDynamicConfig(true)

  return [ampInstance]
}
