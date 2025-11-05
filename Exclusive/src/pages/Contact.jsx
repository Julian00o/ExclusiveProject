import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addTimer } from '../Redux/Slice/countSlice'

function Contact() {
	const {timer} = useSelector((state) => state.count)
	const dispatch = useDispatch()
	const dispatchs = useDispatch()
	return (
		<div>
			Contact
			<h4>{timer}</h4>
			<button onClick={() => dispatch(addTimer())}>Add</button>
		</div>
	)
}

export default Contact
