import React from 'react'
import Header from '../other/Header'
import CreateTask from '../other/CreateTask'
import AllTask from '../other/AllTask'

const AdminDashboard = (props) => {
  const adminData = {
    firstname: "Admin"
  }
  return (
    <div className='h-screen w-full p-7'> 
      <Header changeUser={props.changeUser} data={adminData}/>
      <CreateTask/>
      <AllTask/>
    </div>
  )
}

export default AdminDashboard
