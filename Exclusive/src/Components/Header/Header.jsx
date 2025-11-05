import React from 'react'
import { Link } from 'react-router-dom'
import './Header.css'
import { useSelector } from 'react-redux'

function Header() {

  const {items} = useSelector((state) => state.favorite)

	return (
		<header className="header">
      <div className="container header-container">
        <div className="logo">Excl<span>usive</span></div>

        <nav className="nav">
          <Link to="/">Home</Link>
			<Link to="/contact">Contact</Link>
        </nav>

        <div className="icons">

         <Link to="/favorite"><img src="../../../src/assets/Wishlist (1).svg" alt="" />
         <p>{items.lenght}</p>
         </Link>
          <img src="../../../src/assets/Cart1 with buy.svg" alt="" />
         <Link to="/login"><img src="../../../src/assets/user.svg" alt="" /></Link>
        </div>
      </div>
    </header>
	)
}

export default Header
