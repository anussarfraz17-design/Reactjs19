// import React from 'react'

const Card = (props) => {
  return (
      <div className="card">
        <img src={props.img} alt=""/>
            <h1>{props.user}</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo nostrum sapiente </p>
            <button>veiw profile</button>
      </div>
  )
}

export default Card
