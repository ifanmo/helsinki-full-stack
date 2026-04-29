import React from 'react'

const Notification = ( { message, error }) => {

  return message ? (
    <div className={error ? 'message error' : 'message'}>
        {message}
    </div>
  ) : null
}

export default Notification