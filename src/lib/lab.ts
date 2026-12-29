/**
 * Where the Mission Lab demo is hosted, for example "https://lab.example.com".
 *
 * Empty while the demo is offline and moving to a new host.
 * Every lab link and "live" label on the page is hidden while this is empty.
 * Set the new address here to bring them all back.
 */
const LAB_ORIGIN: string = "";

export const LAB_CONSOLE = LAB_ORIGIN && `${LAB_ORIGIN}/console/`;
export const LAB_SHOWCASE = LAB_ORIGIN && `${LAB_ORIGIN}/console/gate/?auto=1`;
export const LAB_DOCS = LAB_ORIGIN && `${LAB_ORIGIN}/docs`;
