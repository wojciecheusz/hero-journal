import { createContext } from 'react';

/* Dane do linków między wpisami (P38): { matcher, sessions, onNavigate }.
   null = ekran bez linków. */
export const LinksContext = createContext(null);
