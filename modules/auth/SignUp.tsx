import { Input, Heading5, CheckBox, RadioButton, ErrorText, DatePickerComponent } from "@components"
import { SearchableInputOverlay } from "@components/SearchInputOverlay"
import { SignUpStyle } from "@styles/SignUpStyle"
import Theme from "@styles/Theme"
import React, { useState, useEffect } from "react"
import { View, TouchableOpacity } from "react-native"
import { PDF } from "@helpers/constant"
import NavigationService from "@navigation/NavigationService"
import { useSelector, useDispatch } from "react-redux"
import { airportSelectors } from "@redux/airports/AirportSelector"
import { getAirports } from "@redux/airports/AirportActions"
import { useLanguageHelper } from "@helpers/LanguageHelper"
import { SignupHeaderButtons } from "./Components/SignupHeaderButtons"
import { RenderView } from "./RenderView"

export const SignUp = ({ ...rest }) => {
  const { data = {}, disableEmail = false, socialAttempt = false } = rest
  const { values, errors, setFieldValue, touched } = data
  const emailClr = !disableEmail ? { color: "#C6C6C6" } : {}
  const [isOtherFocued, setIsOtherFocued] = useState(false)
  const dispatch = useDispatch()
  const airportList = useSelector(airportSelectors.airportList)

  useEffect(() => {
    if (airportList.length == 0) {
      dispatch(getAirports())
    }
  }, [])

  console.log(values)

  const { translation } = useLanguageHelper()

  const radioBtnMenu = [
    { label: translation("REGISTER.MAN"), value: "man" },
    { label: translation("REGISTER.WOMAN"), value: "woman" },
    { label: translation("REGISTER.OTHER"), value: "other" },
  ]
  return (
      <RenderView socialAttempt={socialAttempt}>
        <View style={SignUpStyle.container}>
          <SignupHeaderButtons />
          <RadioButton
              checkedValue={(value) => {
                setFieldValue("gender", value)
              }}
              items={radioBtnMenu}
              labelStyle={SignUpStyle.blackText}
              containerStyle={SignUpStyle.radioBtnContainer}
          />
          <ErrorText style={SignUpStyle.err}>
            {touched.gender && errors.gender ? translation(errors.gender) : null}
          </ErrorText>
          <Input
              autoCapitalize={"none"}
              onFocus={() => setIsOtherFocued(true)}
              onBlur={() => setIsOtherFocued(false)}
              value={values?.userName}
              onChangeText={(txt) => setFieldValue("userName", txt)}
              style={SignUpStyle.input(values?.userName ? "700" : "400")}
              placeholderTextColor={Theme.ui.grey6}
              containerStyle={SignUpStyle.inputContainer}
              placeholder={translation("REGISTER.USERNAME")}
          />
          <ErrorText style={SignUpStyle.err}>
            {touched.userName && errors.userName ? translation(errors.userName) : null}
          </ErrorText>
          {!socialAttempt && (
              <>
                <Input
                    autoCapitalize={"none"}
                    onFocus={() => setIsOtherFocued(true)}
                    onBlur={() => setIsOtherFocued(false)}
                    value={values?.email}
                    onChangeText={(txt) => setFieldValue("email", txt.trim())}
                    style={{
                      ...SignUpStyle.input(values?.email ? "700" : "400"),
                      ...emailClr,
                    }}
                    placeholderTextColor={Theme.ui.grey6}
                    containerStyle={{
                      ...SignUpStyle.inputContainer,
                      backgroundColor: disableEmail ? Theme.ui.inputColor : Theme.ui.disableInputColor,
                    }}
                    placeholder="Email"
                    editable={disableEmail}
                />

                <ErrorText style={SignUpStyle.err}>
                  {touched.email && errors.email ? translation(errors.email) : null}
                </ErrorText>
              </>
          )}
          {!socialAttempt && (
              <>
                <Input
                    autoCapitalize={"none"}
                    onFocus={() => setIsOtherFocued(true)}
                    onBlur={() => setIsOtherFocued(false)}
                    value={values?.confirmEmail}
                    onChangeText={(txt) => {
                      setFieldValue("confirmEmail", txt.trim())
                    }}
                    style={{
                      ...SignUpStyle.input(values?.confirmEmail ? "700" : "400"),
                      ...emailClr,
                    }}
                    placeholderTextColor={Theme.ui.grey6}
                    containerStyle={{
                      ...SignUpStyle.inputContainer,
                      backgroundColor: disableEmail ? Theme.ui.inputColor : Theme.ui.disableInputColor,
                    }}
                    placeholder={translation("REGISTER.CONFIRM_EMAIL")}
                    editable={disableEmail}
                />
                <ErrorText style={SignUpStyle.err}>
                  {(!data?.isValid && values.confirmEmail && values?.email) ||
                  (touched.confirmEmail && errors.confirmEmail)
                      ? translation(errors.confirmEmail)
                      : null}
                </ErrorText>
              </>
          )}

          {!socialAttempt && (
              <>
                <Input
                    autoCapitalize={"none"}
                    onFocus={() => setIsOtherFocued(true)}
                    onBlur={() => setIsOtherFocued(false)}
                    value={values?.password}
                    onChangeText={(txt) => setFieldValue("password", txt)}
                    style={SignUpStyle.input(values?.password ? "700" : "400")}
                    placeholderTextColor={Theme.ui.grey6}
                    containerStyle={SignUpStyle.inputContainer}
                    placeholder={translation("GENERAL.PASSWORD")}
                    passwordFiled={true}
                />
                <ErrorText style={SignUpStyle.err}>
                  {touched.password && errors.password ? translation(errors.password) : null}
                </ErrorText>
              </>
          )}

          <DatePickerComponent
              onOpenDatePicker={() => setIsOtherFocued(true)}
              onCloseDatePicker={() => setIsOtherFocued(false)}
              value={values?.dateOfBirth}
              onDateSelect={(date) => {
                setFieldValue("dateOfBirth", date)
              }}
              style={SignUpStyle.input(values?.dateOfBirth ? "700" : "400")}
              placeholderTextColor={Theme.ui.grey}
              containerStyle={SignUpStyle.inputContainer}
              placeholder={translation("REGISTER.DATE_OF_BIRTH")}
              noMinimumDate={true}
          />
          <ErrorText style={SignUpStyle.err}>
            {touched.dateOfBirth && errors.dateOfBirth ? translation(errors.dateOfBirth) : null}
          </ErrorText>
          <SearchableInputOverlay
              inputStyle={SignUpStyle.input(values?.airportReference ? "700" : "400")}
              inputContainerStyle={SignUpStyle.inputContainer}
              onSelectItem={(text) => setFieldValue("airportReference", text)}
              isOtherFocued={isOtherFocued}
              onClickItem={(i) => setFieldValue("airport_id", i?.airport_id)}
          />
          <ErrorText style={SignUpStyle.err}>
            {touched.airportReference && errors.airportReference
                ? translation(errors.airportReference)
                : null}
          </ErrorText>
          <View>
            <CheckBox
                checked={values.termAndCondition}
                onTouch={() => setFieldValue("termAndCondition", !values.termAndCondition)}
            >
              <TouchableOpacity
                  style={SignUpStyle.termsButton}
                  activeOpacity={0.8}
                  onPress={() => {
                    NavigationService.navigate("PdfScreen", {
                      pdfPath: PDF.fullTerms,
                      title: "Terms and Conditions",
                    })
                  }}
              >
                <Heading5 style={SignUpStyle.terms}>
                  {translation("REGISTER.AGREE1")}
                  <Heading5 style={SignUpStyle.termTxt}> {translation("REGISTER.AGREE2")}</Heading5>
                </Heading5>
              </TouchableOpacity>
            </CheckBox>
          </View>
        </View>
      </RenderView>
  )
}
