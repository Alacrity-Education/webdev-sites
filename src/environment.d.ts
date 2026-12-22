declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NEXT_PUBLIC_SITE_URL?: string
      NEXT_PUBLIC_SERVER_URL?: string
    }
  }
}

export {}
