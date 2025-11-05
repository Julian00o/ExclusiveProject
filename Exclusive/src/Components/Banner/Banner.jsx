import React, {useEffect} from 'react'
import './Banner.css'
import Button from 'react-bootstrap/Button'
import Carousel from 'react-bootstrap/Carousel'
import phone from '../../../src/assets/image/phone.svg'
import { useSelector, useDispatch } from 'react-redux'
import { getCategory } from '../../Redux/thunk/thunk'

function Banner() {
	const {list, loading, error} = useSelector((state) => state.category)
	const dispatch = useDispatch()


	useEffect(() => {
		dispatch(getCategory())
	}, [])

  console.log(list);
	

	return (
		<div className='banner'>
			<div className='sidebar'>
				<ul>
					{
						list.map((item, index) => (
							<li key={index}>{item}</li>
						))
					}
				</ul>
				<Button variant="secondary" className="sidebar-btn">
					Shop Now
				</Button>
			</div>

			<div className='carousel'>
				<Carousel>
					<Carousel.Item>
						<img
							className="d-block w-100"
							src={phone}
							alt="First slide"
						/>
						<Carousel.Caption>
							<h3>New Collection</h3>
							<p>Discover the latest smartphones of 2025</p>
						</Carousel.Caption>
					</Carousel.Item>

					<Carousel.Item>
						<img
							className="d-block w-100"
							src="https://img.freepik.com/free-vector/electronics-store-twitter-header_23-2151173093.jpg?semt=ais_hybrid&w=740&q=80"
							alt="Second slide"
						/>
						<Carousel.Caption>
							<h3>Exclusive Deals</h3>
							<p>Save up to 40% on electronics</p>
						</Carousel.Caption>
					</Carousel.Item>

					<Carousel.Item>
						<img
							className="img3"
							src="https://bandesign.ru/wp-content/uploads/2019/12/1280_foxtech_0400.jpg"
							alt="Third slide"
						/>
						<Carousel.Caption>
							<h3>Modern Lifestyle</h3>
							<p>Smart devices for smart people</p>
						</Carousel.Caption>
					</Carousel.Item>
				</Carousel>
			</div>
		</div>
	)
}

export default Banner




