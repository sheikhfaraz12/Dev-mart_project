import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.scss';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.js'
import SidebarProvide from './context/sidebar.context.jsx';
import { Provider } from 'react-redux';
import { persistor, store } from './redux/store.jsx';
import { PersistGate } from 'redux-persist/integration/react';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
      <SidebarProvide>
        <App />
      </SidebarProvide>
    </PersistGate>
    </Provider>
  </StrictMode>,
)
