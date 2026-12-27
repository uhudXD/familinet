"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      attribute="class"
      disableTransitionOnChange
      {...props}
      forcedTheme="light"
      enableSystem={false}
      enableColorScheme
    >
      {children}
    </NextThemesProvider>
  )
}

export { ThemeProvider }
