import { createSlice } from '@reduxjs/toolkit';

const favoriteSlice = createSlice({
	name: 'favorite',
	initialState: {
		items: []
	}, 
	reducers: {
		addFavorite: (state, action) => {
			state.items.push(action.payload)
		}
	}
})

export const {addFavorite} = favoriteSlice.actions;
export default favoriteSlice.reducer