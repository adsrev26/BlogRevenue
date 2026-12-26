import React from 'react'
import fundamentals from '../../data/Mcq/Networking/fundamentals.json'
import McqSubjectPage from './McqSubjectPage'

export default function Networking() {
  return (
    <McqSubjectPage
      subject="Networking"
      description="Practise networking MCQs covering the OSI model, protocols, addressing, routing, devices, and common security concepts."
      datasets={[fundamentals]}
    />
  )
}
