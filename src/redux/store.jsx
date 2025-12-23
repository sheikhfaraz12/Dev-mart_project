import { configureStore } from '@reduxjs/toolkit'
import rootReducer from "./root-reducer"
import { persistReducer, persistStore } from 'redux-persist'

const customStorage = {
  getItem: (key) => {
    return Promise.resolve(localStorage.getItem(key))
  },
  setItem: (key, value) => {
    return Promise.resolve(localStorage.setItem(key, value))
  },
  removeItem: (key) => {
    return Promise.resolve(localStorage.removeItem(key))
  },
}

const persistConfig = {
    key: "root",
    storage: customStorage,
}

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE', 'persist/REGISTER'],
      },
    }),
})

export const persistor = persistStore(store)


// import { configureStore } from '@reduxjs/toolkit'
// import rootReducer from "./root-reducer"
// import storage from 'redux-persist/lib/storage'
// import persistReducer from 'redux-persist/es/persistReducer'
// import persistStore from 'redux-persist/es/persistStore'

// const persistConfig = {
//     key: "root",
//     storage: storage
// }

// const persistedReducer = persistReducer(persistConfig, rootReducer)


// export const store = configureStore({
//   reducer: persistedReducer,
// })

// export const persistor = persistStore(store)