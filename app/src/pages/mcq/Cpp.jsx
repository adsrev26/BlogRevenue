import React from 'react'
import inheritance from '../../data/Mcq/C++/inheritance.json'
import oops from '../../data/Mcq/C++/oops.json'
import McqSubjectPage from './McqSubjectPage'

export default function Cpp() {
  return (
    <McqSubjectPage
      subject="C++"
      description="Practise C++ fundamentals, object-oriented programming, inheritance, and core language behavior with scored multiple-choice questions."
      datasets={[inheritance, oops]}
    />
  )
}
