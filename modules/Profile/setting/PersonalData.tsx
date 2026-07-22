import { AppButton, Heading5, SuccessCheck, DatePickerComponent } from "@components"
import { SearchableInputOverlay } from "@components/SearchInputOverlay"
import { ErrorText, Label15 } from "@components/Text"
import { changeProfileSchema } from "@modules/auth/menu"
import { settingsStyles } from "@styles/Settings"
import Theme from "@styles/Theme"
import { Formik } from "formik"
import React, { useState, useEffect } from "react"
import { View, Platform, Keyboard } from "react-native"
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view"
import OverlaySpinner from "react-native-loading-spinner-overlay"
import { useDispatch, useSelector } from "react-redux"
import { KeyboardAwareView } from "react-native-keyboard-aware-view"
import { UserSelector } from "@redux/user/UserSelector"
import { changeProfile, setPersonalDataUpdated } from "@redux//user/UserActions"

import { airportSelectors } from "@redux/airports/AirportSelector"
import { getAirports } from "@redux/airports/AirportActions"
import { useLanguageHelper } from "@helpers/LanguageHelper"
export const PersonalData = () => {
  const loading = useSelector(UserSelector.loading)
  const personalDataUpdated = useSelector(UserSelector.personalDataUpdated)
  const currentUser = useSelector(UserSelector.currentUser)
  const [isOtherFocued, setIsOtherFocued] = useState(false)
  const [updated_airport, setUpdatedAirport] = useState()

  const dispatch = useDispatch()

  const airportList = useSelector(airportSelectors.airportList)

  useEffect(() => {
    if (airportList.length == 0) {
      dispatch(getAirports())
    }
  }, [])

  const { translation } = useLanguageHelper()

  return (
    <>
      <View style={settingsStyles.settingConatiner}>
        <KeyboardAwareView animated={true}>
          <KeyboardAwareScrollView
            keyboardShouldPersistTaps="handled"
            nestedScrollEnabled={true}
            showsVerticalScrollIndicator={false}
          >
            <Heading5 style={settingsStyles.title}>{translation("SETTINGS.ACCOUNT")}</Heading5>

            <Formik
              validationSchema={changeProfileSchema}
              initialValues={{
                dateOfBirth: currentUser.birthdate || "",
                referenceAirport: currentUser.airport || "",
              }}
              onSubmit={(values) => {
                const { dateOfBirth, referenceAirport } = values || {}
                const payload = {
                  birthday: dateOfBirth,
                  airport: referenceAirport,
                  airport_id: updated_airport?.airport_id,
                }
                return dispatch(changeProfile(payload))
              }}
            >
              {({ setFieldValue, errors, touched, handleSubmit, values }) => {
                return (
                  <View style={settingsStyles.inputNTitleContainer}>
                    <Label15 style={settingsStyles.txt}>
                      {translation("REGISTER.DATE_OF_BIRTH")}
                    </Label15>

                    <DatePickerComponent
                      onOpenDatePicker={() => {
                        Keyboard.dismiss()
                      }}
                      value={values?.dateOfBirth}
                      onDateSelect={(date) => {
                        setFieldValue("dateOfBirth", date)
                      }}
                      style={Platform.OS === "ios" ? settingsStyles.input : settingsStyles.iosInput}
                      containerStyle={settingsStyles.inputContianer}
                      noMinimumDate={true}
                    />
                    <ErrorText style={settingsStyles.err}>
                      {touched.dateOfBirth && errors.dateOfBirth ? errors.dateOfBirth : null}
                    </ErrorText>
                    <View style={{ zIndex: 20 }}>
                      <Label15 style={settingsStyles.txt}>
                        {translation("REGISTER.REFERENCE_AIRPORT")}
                      </Label15>
                      <SearchableInputOverlay
                        onSelectItem={(text) => {
                          setFieldValue("referenceAirport", text)
                        }}
                        isOtherFocued={isOtherFocued}
                        inputStyle={
                          Platform.OS === "ios" ? settingsStyles.input : settingsStyles.iosInput
                        }
                        inputContainerStyle={settingsStyles.inputContianer}
                        overLayStyle={settingsStyles.overlay}
                        initialValue={values.referenceAirport}
                        onClickItem={(item) => {
                          setUpdatedAirport(item)
                        }}
                      />

                      {touched?.referenceAirport && errors?.referenceAirport && (
                        <ErrorText>{errors.referenceAirport}</ErrorText>
                      )}
                    </View>
                    <AppButton
                      onPress={() => {
                        handleSubmit()
                      }}
                      btnTitle={translation("GENERAL.SAVECHANGES")}
                      btnStyle={{ ...settingsStyles.buttn, ...settingsStyles.personalDataBtn }}
                      textStyle={settingsStyles.btnText}
                    />
                  </View>
                )
              }}
            </Formik>
          </KeyboardAwareScrollView>
        </KeyboardAwareView>
      </View>
      <SuccessCheck
        showSuccess={personalDataUpdated}
        onClose={() => {
          dispatch(setPersonalDataUpdated(false))
        }}
      />
      <OverlaySpinner color={Theme.ui.appSecondaryColor} visible={loading} />
    </>
  )
}
