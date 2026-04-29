import React from 'react'
import { useNotificationValue } from '../NotificationContext'

const Notification = () => {
  const notification = useNotificationValue()

  if (!notification) {
    return null
  }

  const { message, messageType } = notification

  const style = {
    backgroundColor: 'lightgrey',
    margin: '10px',
    padding: '10px',
    border: '2px solid',
    borderColor: messageType === 'success' ? 'green' : 'red',
    borderRadius: '5px',
  }

  return (
    <div style={style}>{message}</div>
  )
}

export default Notification