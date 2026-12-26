import React from 'react'
import fundamentals from '../../data/Mcq/Warehousing/fundamentals.json'
import McqSubjectPage from './McqSubjectPage'

export default function Warehousing() {
  return (
    <McqSubjectPage
      subject="Data Warehousing and Mining"
      description="Practice MCQs covering data warehouse architecture, ETL, dimensional modeling, OLAP, data mining, classification, clustering, and evaluation."
      datasets={[fundamentals]}
    />
  )
}
