import React from 'react'
import fundamentals from '../../data/Mcq/Networking/fundamentals.json'
import McqSubjectPage from './McqSubjectPage'

export default function Networking() {
  return (
    <McqSubjectPage
      subject="Networking"
      description="Practice networking MCQs covering the OSI model, protocols, addressing, routing, and security."
      datasets={[fundamentals]}
    />
  )
}
