import React, { useState, useImperativeHandle, forwardRef } from "react"
import PropTypes from "prop-types"
import { Modal } from "react-native"
import { animationType } from "@helpers/constant"

interface Props {
  style: object
  visible: boolean
  animationType: animationType
  children: any
  onDimiss: Function
}

export const FullScreenModal: React.ComponentType<any> = forwardRef((props: Props, ref) => {
  const [visible, setVisible] = useState(false)
  let _visible = false

  useImperativeHandle(ref, () => ({
    showModal: () => {
      setVisible(true)
      _visible = true
    },
    closeModal: () => {
      setVisible(false)
      _visible = false
    },
    isVisible: () => _visible,
  }))

  return (
    <Modal
      visible={props?.visible || visible}
      animationType={props.animationType || animationType.slide}
      style={{ flex: 1 }}
      onDismiss={() => {
        setVisible(false)
        props?.onDimiss()
      }}
    >
      {props?.children}
    </Modal>
  )
})
