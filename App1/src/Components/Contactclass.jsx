import React, { Component } from 'react'

export default class Contactclass extends Component {
  render() {
    return (
      <div>
        <h2>The contact saved for {this.props.name}</h2>
      </div>
    )
  }
}