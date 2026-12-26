import React from 'react'
import inheritance from '../../data/Mcq/C++/inheritance.json'
import oops from '../../data/Mcq/C++/oops.json'
import McqSubjectPage from './McqSubjectPage'

export default function Cpp() {
  return (
    <McqSubjectPage
      subject="C++"
      description="Practice C++ MCQs covering language fundamentals, object-oriented programming, and inheritance."
      datasets={[inheritance, oops]}
    />
  )
}
