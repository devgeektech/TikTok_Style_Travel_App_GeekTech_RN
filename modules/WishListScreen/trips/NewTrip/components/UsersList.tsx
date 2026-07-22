import React, { useState, useEffect } from "react"
import { View, TouchableOpacity, LogBox, StyleSheet, Dimensions } from "react-native"
import { CachedImage, List } from "@components"
import { Label12Bold } from "@components/Text"
import { UserSelector } from "@redux/user/UserSelector"
import { useSelector } from "react-redux"
import Theme from "@styles/Theme"
import Headline from "./Headline"
import { removeDuplicates } from "@helpers/UtilsHelper"
LogBox.ignoreLogs([
  "VirtualizedLists should never be nested", // TODO: Remove when fixed
])
interface Props {
  travellers: any
  onClick: (u: any) => void
  searchedText: string
}
const { width } = Dimensions.get("window")
const UsersList = ({ travellers, onClick, searchedText }: Props) => {
  const [data, setData] = useState([])
  const myFollowings = useSelector(UserSelector.currentUserFollowings)
  const myFollowers = useSelector(UserSelector.currentUserFollowers)
  const currentUser = useSelector(UserSelector.currentUser)
  useEffect(() => {
    getData()
  }, [travellers, searchedText])

  const getData = () => {
    let people = [...myFollowings, ...myFollowers]
    let difference = people.filter(
      (x) =>
        travellers.filter((i) => i.user_id == x.user_id).length == 0 &&
        x.username.toLowerCase().includes(searchedText.toLowerCase()),
    )
    let withoutMe = difference.filter((i) => i.user_id !== currentUser?.user_id)
    setData(removeDuplicates(withoutMe, "user_id"))
  }

  const UserItem = ({ item }) => {
    return (
      <TouchableOpacity onPress={() => onClick(item)} style={styles.itemStyle}>
        <CachedImage source={{ uri: item.thumbnail }} style={styles.image} />
        <Label12Bold style={styles.name}>{item.username}</Label12Bold>
      </TouchableOpacity>
    )
  }
  return (
    <View style={styles.container}>
      <Headline text1="Select partner" style={{ marginBottom: 20 }} />
      <List
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => `${index}`}
        data={data}
        contentContainerStyle={styles.contentContainerStyle}
        renderItem={({ item }) => <UserItem item={item} />}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { width: "100%", marginTop: 7 },
  itemStyle: {
    width: width / 4,
    alignItems: "center",
    marginHorizontal: 7,
  },
  name: { color: Theme.custom.black, textAlign: "center", marginTop: 7 },
  image: { width: 55, height: 55, borderRadius: 27.5 },
  contentContainerStyle: { paddingHorizontal: 13 },
})
export default UsersList
