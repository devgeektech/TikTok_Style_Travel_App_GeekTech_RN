import React, { FC, forwardRef, useState, useEffect } from "react"
import RBSheet from "react-native-raw-bottom-sheet"
import { Label18Bold, Label15Bold, Label12Light, Label14 } from "@components/Text"
import { View, TouchableOpacity } from "react-native"
import { ContentStyles as styles } from "@styles/Content"
import ReportButton from "./ReportButton"
import OverlaySpinner from "react-native-loading-spinner-overlay"
import Theme from "@styles/Theme"
import { createComplaint, setComplaintSuccess } from "@redux/complaints/ComplaintActions"
import { useDispatch, useSelector } from "react-redux"
import { complaintSelectors } from "@redux/complaints/ComplaintSelector"
import { useLanguageHelper } from "@helpers/LanguageHelper"

const MAX_HEIGHT = 520
interface ReportSheetProps {
  postId: Number
}

const ReportSheet: FC<ReportSheetProps> = forwardRef(({ postId }, ref) => {
  const [height, setHeight] = useState(MAX_HEIGHT)
  const [submitted, setSubmitted] = useState(false)
  const complaintLoading = useSelector(complaintSelectors.complaintLoading)
  const complaintSuccess = useSelector(complaintSelectors.complaintSuccess)
  const dispatch = useDispatch()
  const { translation } = useLanguageHelper()

  useEffect(() => {
    setHeight(MAX_HEIGHT)
  }, [])

  useEffect(() => {
    if (complaintSuccess) {
      onComplaintSuccess()
    }
  }, [complaintSuccess])

  const onComplaintSuccess = () => {
    setSubmitted(true)
    setHeight(319)
    dispatch(setComplaintSuccess(false))
  }

  const reportOptions = [
    {
      key: "one",
      title: translation("REPORT.OPTION1"),
    },
    {
      key: "two",
      title: translation("REPORT.OPTION2"),
    },
    {
      key: "three",
      title: translation("REPORT.OPTION3"),
    },
    {
      key: "four",
      title: translation("REPORT.OPTION4"),
    },
    {
      key: "five",
      title: translation("REPORT.OPTION5"),
    },
    {
      key: "six",
      title: translation("REPORT.OPTION6"),
    },
  ]

  return (
    <RBSheet
      ref={ref}
      closeOnDragDown={false}
      closeOnPressMask={false}
      customStyles={{
        wrapper: styles.wrapper,
        draggableIcon: { ...styles.draggableIcon, ...styles.reportDashIcon },
        container: { ...styles.sheet, height: height },
      }}
      animationType={"slide"}
    >
      <Label18Bold style={styles.reportTitle}> {translation("REPORT.TITLE")}</Label18Bold>
      <View style={styles.reportsOptions}>
        <Label15Bold style={styles.reasonTitle}>
          {submitted ? translation("REPORT.THANKS") : translation("REPORT.SUBTITLE")}
        </Label15Bold>
        <Label12Light style={styles.reportDescription}>
          {submitted ? translation("REPORT.THANKS_DESCRIPTION") : translation("REPORT.DESCRIPTION")}
        </Label12Light>
        {!submitted && (
          <View style={styles.reportsOptionsContainer}>
            {reportOptions.map((item, index) => (
              <ReportButton
                key={index.toString()}
                title={item.title}
                onPress={() => {
                  const request = {
                    post_id: postId,
                    message: item.title,
                  }
                  dispatch(createComplaint(request))
                }}
                noBorder={reportOptions.length - 1 == index}
              />
            ))}
          </View>
        )}
        <TouchableOpacity
          style={[styles.closeReport, { marginTop: submitted ? 60 : 10 }]}
          disabled={complaintLoading}
          onPress={() => {
            ref.current.close()
            setTimeout(() => {
              setHeight(MAX_HEIGHT)
              setSubmitted(false)
            }, 500)
          }}
        >
          <Label14 style={styles.closeText}>{translation("GENERAL.CLOSE")}</Label14>
        </TouchableOpacity>
      </View>
      <OverlaySpinner color={Theme.ui.appSecondaryColor} visible={complaintLoading} />
    </RBSheet>
  )
})

export default ReportSheet
