import React from 'react'
import { ReactNode } from 'react'
import { ClerkProvider } from '@clerk/nextjs'
import Header from '@/components/ui/header'
import './globals.css'

function Layout({children}: {children: ReactNode}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </head>
        <body>
          <Header />
          {children}
        </body>
      </html>
    </ClerkProvider>
  )
}

export default Layout