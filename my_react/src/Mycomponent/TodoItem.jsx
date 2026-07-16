import React from 'react'

export default function TodoItem({ item }) {
  if (!item) {
    return null
  }

  return (
    <tr>
      <td>{item.id}</td>
      <td>{item.name}</td>
      <td>{item.email}</td>
    </tr>
  )
}
