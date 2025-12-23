import { createContext, useState } from "react";

export const sidebarContext = createContext();

const SidebarProvide = ({ children }) => {

  const [is_sidebar, setSidebar] = useState(false);

  const sidebarOpen = () => setSidebar(true);
  const sidebarClose = () => setSidebar(false);

  return (
    <sidebarContext.Provider value={{ is_sidebar, sidebarOpen, sidebarClose }}>
      {children}
    </sidebarContext.Provider>
  );
};

export default SidebarProvide;
