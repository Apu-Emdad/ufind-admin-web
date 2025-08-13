import { createContext, useContext } from 'react';

export const MenuContext = createContext<any>({});
export const useMenuContext = () => useContext(MenuContext);
