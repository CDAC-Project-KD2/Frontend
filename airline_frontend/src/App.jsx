import { useState } from 'react'
import { Route, Routes, Navigate } from "react-router-dom"


import StaffLayout from './components/Layouts/StaffLayout'
import StaffDashboard from './components/staff/StaffDashboard'
import FlightSchedule from './components/staff/FlightSchedule'
import FlightDetails from './components/staff/FlightDetails'
import UpdateFlightStatus from './components/staff/UpdateFlightStatus'
import PassengerList from './components/staff/PassengerList'
import CheckIn from './components/staff/CheckIn'
import AssistCancellation from './components/staff/AssistCancellation'


function App() {
  return (
    <Routes>

      <Route path="/staff" element={<Navigate to="/staff/dashboard" replace />} />
      <Route path="/staff/*" element={<StaffLayout />}>
        <Route path="dashboard" element={<StaffDashboard />} />
        <Route path="schedule" element={<FlightSchedule />} />
        <Route path="flight-details" element={<FlightDetails />} />
        <Route path="update-status" element={<UpdateFlightStatus />} />
        <Route path="passengers" element={<PassengerList />} />
        <Route path="checkin" element={<CheckIn />} />
        <Route path="cancellations" element={<AssistCancellation />} />
      </Route>
    </Routes>
  )
}

export default App
