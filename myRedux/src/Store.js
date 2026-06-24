
// Old Redux
// import {createStore} from 'redux';

// //Intial state
// const intialState = {
//     user: {
//         username: "Siddartha",
//         balance: 25000,
//     }
// }
// // Action
// export const addMoney = (amt)=> ({
//     type: "addMoney",
//     payload: amt,
// });

// export const removeMoney= (amt)=>({
//     type: "removeMoney",
//     payload: amt,
// });

// // Reducer
// function reducer(state = intialState, action) {
//     switch(action.type) {
//         case "addMoney":
//             return {
//                 user: {
//                     username: state.user.username,
//                     balance: state.user.balance + action.payload,
//                 },
//             };
//         case "removeMoney":
//             return {
//                 user: {
//                     username:state.user.username,
//                     balance: state.user.balance - action.payload,
//                 }
//             }
//         default:
//             return state;
//     }
// }


// const store = createStore(reducer);
// export default store;

// New Redux

import {configureStore , createSlice} from '@reduxjs/toolkit'
const userSlice = createSlice({
  name: "user",
  initialState: {
    username: "Siddartha",
    balance: 250000,
  },
  
  reducers: {
    addMoney: (state, action) => {
      state.balance += action.payload;
    },
    removeMoney: (state, action) => {
      state.balance -= action.payload;
    }
  },
});
export const { addMoney, removeMoney } = userSlice.actions;

const store = configureStore({
  reducer: { user: userSlice.reducer },
});

export default store;

