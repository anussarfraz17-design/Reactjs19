// import React from 'react'
import Card from './components/Card'
const App = () => {
  return (
    <div className='parent'>
      <Card user = "Arzo" img ="https://images.unsplash.com/photo-1797398931956-236b85e6fa15?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" />
      <Card user ="Sara" img ="https://images.unsplash.com/photo-1797692495979-b76f3f3afe69?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" />
      <Card user = "Aliya" img = "https://plus.unsplash.com/premium_photo-1793949714480-523a8a2014d7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>


    </div>
  )
}

export default App
