import React from 'react'
import './LovePants.css'
import bag from '../../assets/image/bag.svg'

function LovePants() {
	return (
		<div className='card'>
			<div className='card-image'>
				<img className='card-item-image' src={bag} alt="Gucci duffle bag" />
				<div className='discount'>35%</div>

				<div className='icons'>
					<img src="" alt="" />
					<img src="" alt="" />
				</div>

				<button className='card-btn'>Add To Cart</button>
			</div>

			<div className='card-content'>
				<h3>Gucci duffle bag</h3>
				<div className='prices'>
					<p className='new-price'>$960</p>
					<p className='old-price'>$1500</p>
				</div>

				<div className='rating'>
					⭐ 4.8
				</div>
			</div>
		</div>
	)
}

export default LovePants
