import React from 'react'

export const Header = (props) => {
  return (
    <header>
        <h1>{props.title}</h1>
              <p>Your one-stop solution for managing tasks efficiently.</p>
    </header>
  )
}
