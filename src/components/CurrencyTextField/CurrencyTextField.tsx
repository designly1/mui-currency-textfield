import AutoNumeric from "autonumeric"
import { withStyles } from "tss-react/mui"
import { TextField, InputAdornment, TextFieldProps } from "@mui/material"
import React from "react"

const styles = () => ({
  textField: (props: CurrencyTextFieldProps) => ({
    textAlign: props.textAlign || "right",
  }),
})

export interface CurrencyTextFieldProps
  extends Omit<
    TextFieldProps,
    | "onChange"
    | "onFocus"
    | "onBlur"
    | "onKeyPress"
    | "onKeyUp"
    | "onKeyDown"
    | "value"
  > {
  type?: "text" | "tel" | "hidden"
  textAlign?: "right" | "left" | "center"
  value?: string | number
  currencySymbol?: string
  decimalCharacter?: string
  decimalCharacterAlternative?: string
  decimalPlaces?: number
  decimalPlacesShownOnBlur?: number
  decimalPlacesShownOnFocus?: number
  digitGroupSeparator?: string
  leadingZero?: "allow" | "deny" | "keep"
  maximumValue?: string
  minimumValue?: string
  negativePositiveSignPlacement?: "l" | "r" | "p" | "s"
  negativeSignCharacter?: string
  outputFormat?: "string" | "number"
  selectOnFocus?: boolean
  positiveSignCharacter?: string
  readOnly?: boolean
  preDefined?: object
  onChange?: (
    event: React.ChangeEvent<HTMLInputElement>,
    value?: string | number
  ) => void
  onFocus?: (
    event: React.FocusEvent<HTMLInputElement>,
    value?: string | number
  ) => void
  onBlur?: (
    event: React.FocusEvent<HTMLInputElement>,
    value?: string | number
  ) => void
  onKeyPress?: (
    event: React.KeyboardEvent<HTMLInputElement>,
    value?: string | number
  ) => void
  onKeyUp?: (
    event: React.KeyboardEvent<HTMLInputElement>,
    value?: string | number
  ) => void
  onKeyDown?: (
    event: React.KeyboardEvent<HTMLInputElement>,
    value?: string | number
  ) => void
}

/**
 * CurrencyTextField is a [react](https://reactjs.org/) component with automated currency and number format, and with [Material-ui](https://material-ui.com/) look and feel.
 *
 * CurrencyTextField is a wrapper component for <a href="https://github.com/autoNumeric/autoNumeric">autonumeric</a> and based on <a href="https://github.com/mkg0/react-numeric">react-numeric</a>.
 *
 * Main features:
 * * Adds thousands separator automatically.
 * * Adds automatically the decimals on blur.
 * * Smart input. User can only type the accepted characters depending on the current value.
 * * Lots of config options...
 * * It accepts all the `props` and `classes` of Material-Ui <a href="https://material-ui.com/api/text-field/#textfield-api">TextField API</a> (Ex: classes, label, helperText, variant).
 * * And also all the `options` from <a href="http://autonumeric.org/guide">AutoNumeric</a>
 */

class CurrencyTextField extends React.Component<any> {
  autonumeric: any
  input: any
  constructor(props: CurrencyTextFieldProps) {
    super(props)
    this.getValue = this.getValue.bind(this)
    this.callEventHandler = this.callEventHandler.bind(this)
  }

  componentDidMount() {
    this.autonumeric = new AutoNumeric(this.input, this.props.value, {
      ...(this.props.preDefined as object),
    })
  }
  componentWillUnmount() {
    this.autonumeric.remove()
  }

  UNSAFE_componentWillReceiveProps(newProps: CurrencyTextFieldProps) {
    const isValueChanged =
      this.props.value !== newProps.value && this.getValue() !== newProps.value

    if (isValueChanged) {
      this.autonumeric.set(newProps.value)
    }
  }

  getValue() {
    if (!this.autonumeric) return
    const valueMapper = {
      string: (numeric: any) => numeric.getNumericString(),
      number: (numeric: any) => numeric.getNumber(),
    }
    return valueMapper[this.props.outputFormat as "string" | "number"](
      this.autonumeric
    )
  }
  callEventHandler(event: any, eventName: any) {
    if (!this.props[eventName]) return
    this.props[eventName](event, this.getValue())
  }
  render() {
    const { classes, currencySymbol, inputProps, InputProps, ...otherProps } =
      this.props

    return (
      <TextField
        inputRef={(ref) => (this.input = ref)}
        onChange={(e) => this.callEventHandler(e, "onChange")}
        onFocus={(e) => this.callEventHandler(e, "onFocus")}
        onBlur={(e) => this.callEventHandler(e, "onBlur")}
        onKeyPress={(e) => this.callEventHandler(e, "onKeyPress")}
        onKeyUp={(e) => this.callEventHandler(e, "onKeyUp")}
        onKeyDown={(e) => this.callEventHandler(e, "onKeyDown")}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">{currencySymbol}</InputAdornment>
          ),
          ...InputProps,
        }}
        inputProps={{
          className: classes.textField,
          ...inputProps,
        }}
        {...otherProps}
      />
    )
  }
}

export default withStyles(CurrencyTextField, styles)

export const predefinedOptions = AutoNumeric.getPredefinedOptions()
