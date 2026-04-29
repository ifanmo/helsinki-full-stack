import React from "react";
import { useState, forwardRef, useImperativeHandle } from "react";
import { Button } from "react-bootstrap";

const Togglable = forwardRef(( props, refs ) => {
  const [visible, setVisible] = useState(false);

  const hideWhenVisible = { display: visible ? 'none' : ''}
  const showWhenVisible = { display: visible ? '' : 'none'}
  
  const toggleVisibility = () => {
    setVisible(prev => !prev)
  }

  useImperativeHandle(refs, () => {
    return {
      toggleVisibility
    }
  })
  
  return (
    <div>
      <div style={hideWhenVisible}>
        <button type='button' class='btn btn-primary' onClick={toggleVisibility}>{props.buttonLabel}</button>
      </div>
      <div style={showWhenVisible}>
        {props.children}
        <button type='button' class='btn btn-primary' onClick={toggleVisibility}>Cancel</button>
      </div>
    </div>
  )
});

export default Togglable;
