export {}

declare global {
  type ClubCollectApi = {
    setupWidgets: () => void
  }

  interface Window {
    ClubCollect?: ClubCollectApi
  }
}
