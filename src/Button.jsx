import React from 'react'
import PropTypes from "prop-types"
const Button = (probs) => {
  const {name} = probs
  return (
    <Button>{name}</Button>
  )
}
Button.defaultProps = {
  name : "Default"
}

export default Button