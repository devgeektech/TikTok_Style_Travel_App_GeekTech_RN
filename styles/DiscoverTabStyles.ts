import { StyleSheet } from "react-native"
import { getHeight, getWidth } from "./responsive"
import Theme from "./Theme"

export const DiscoverTabStyles = StyleSheet.create({
  container: {
    backgroundColor: Theme.custom.white,
    borderBottomWidth: 1,
    borderBottomColor: Theme.ui.grey3,
    marginHorizontal: 10,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    elevation: 0,
  },
  tabIndicator: {
    height: 0,
  },
  tabButton: {
    paddingVertical: 18,
    width: getWidth(47.5),
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  tabBtnLabel: {
    flex: 1,
    textTransform: "uppercase",
  },
  travellerTabWraper: { paddingTop: 15, justifyContent: "center", alignItems: "center", flex: 1 },
  travellerList: { height: getHeight("80%"), width: "100%" },
  travellersListItem: {
    flexDirection: "row",
    paddingHorizontal: 17.5,
    paddingVertical: 5,
    marginTop: 5,
  },
  proflieImg: {
    width: 32,
    height: 32,
    borderRadius: 60,
    borderWidth: 0.5,
    marginRight: 22,
    borderColor: Theme.ui.inputBorderColor,
  },
  travellerName: {
    color: Theme.custom.black,
  },
  destinationTabWrapper: {
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
})
