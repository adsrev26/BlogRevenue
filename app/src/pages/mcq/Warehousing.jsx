import React from 'react'
import fundamentals from '../../data/Mcq/Warehousing/fundamentals.json'
import McqSubjectPage from './McqSubjectPage'

export default function Warehousing() {
  return (
    <McqSubjectPage
      subject="Data Warehousing and Mining"
      description="Practise warehousing architecture, dimensional modeling, ETL, OLAP, data mining, classification, clustering, and evaluation concepts."
      datasets={[fundamentals]}
    />
  )
}
