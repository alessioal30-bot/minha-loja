export const getBaseURL = () => {
  return process.env.NEXT_PUBLIC_BASE_URL || (process.env.NODE_ENV === "production" ? "https://www.apcmcomercioesrvltda.com.br" : "http://localhost:8000")
}
