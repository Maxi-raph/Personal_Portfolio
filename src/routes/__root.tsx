import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { createRootRouteWithContext } from '@tanstack/react-router'
import type { QueryClient } from '@tanstack/react-query'
import Footer from '../components/Footer'
import Header from '../components/Header'
import { NavProvider } from '#/context/navContext'
import appCss from '../styles.css?url'
import { FileQuestionMark, FolderOpen, Home } from 'lucide-react';
import AnimatedLink from '#/components/AnimatedLink'
import { Toaster } from 'sonner'



const THEME_INIT_SCRIPT = `(function(){try{var stored=window.localStorage.getItem('theme');var mode=(stored==='light'||stored==='dark'||stored==='auto')?stored:'auto';var prefersDark=window.matchMedia('(prefers-color-scheme: dark)').matches;var resolved=mode==='auto'?(prefersDark?'dark':'light'):mode;var root=document.documentElement;root.classList.remove('light','dark');root.classList.add(resolved);if(mode==='auto'){root.removeAttribute('data-theme')}else{root.setAttribute('data-theme',mode)}root.style.colorScheme=resolved;}catch(e){}})();`
 const notFoundPage = ()=> (

    <div className="flex justify-center pt-35 h-screen">
      <div>
        <div className="relative">
          <h1 className="text-text-muted/30 text-center text-[180px] font-bold">404</h1>
          <div className="absolute top-1/2 translate-y-[-50%] left-1/2 translate-x-[-50%] flex justify-center p-3 bg-surface/30 backdrop-blur-lg rounded-xl border border-accent-text">
          <FileQuestionMark size={24} className='text-accent-text'/>
          </div>
        </div>
        <h2 className=" font-extrabold text-4xl text-center text-text-primary">Page Not Found</h2>
        <p className="text-text-secondary text-sm mt-2 max-w-md text-center">
          Looks like this route wandered off into the void
          because the page you're looking for does not exist.</p>
        <div className="flex items-center justify-center gap-4 mt-6">
          <AnimatedLink 
          classes='flex gap-2 items-center py-2.5 px-6 rounded-xl
            transition bg-gray-700/30 hover:bg-accent-hover hover:text-background focus:bg-accent-hover focus:text-background active:bg-accent-hover active:text-background text-sm shadow-gray-700 shadow-md'
          route='/'
          func={()=> undefined}><Home size={16}/> Back To Home</AnimatedLink>
          <AnimatedLink 
          classes='flex gap-2 items-center py-2.5 px-6 rounded-xl
            transition bg-gray-700/30 hover:bg-accent-hover hover:text-background focus:bg-accent-hover focus:text-background active:bg-accent-hover active:text-background text-sm shadow-gray-700 shadow-md'
          route='/projects'
          func={()=> undefined}><FolderOpen size={16}/> View Projects</AnimatedLink>
        </div>
      </div>
    </div>
  )


 const errorPage = ({ error }: {error: any}) => (
    <div className="p-8 text-center">
      <h1 className="text-2xl font-bold mb-2">Connection Error</h1>
      <p className="text-gray-600">
        The backend is probably waking up from sleep. Refresh the page in a moment.
      </p>
      <pre className="mt-4 text-sm text-red-500 bg-gray-100 p-4 rounded">
        {error.message}
      </pre>
    </div>
  )

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
}>()({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Ralph\'s Portfolio',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: notFoundPage,
  errorComponent: errorPage,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="overflow-x-clip" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
          <HeadContent />
          </head>
          
            <body className="overflow-x-clip">
              <NavProvider> 
                <Toaster 
                  position='top-right'
                  toastOptions={{
                    className: 'bg-surface-elevated text-text-primary border border-text-muted rounded-xl shadow-lg',
                  }}
                />
                <Header />
                <main className='px-4'>
                  {children}
                </main>
                <Footer />
                <TanStackDevtools
                config={{
                  position: 'bottom-right',
                }}
                plugins={[
                  {
                    name: 'Tanstack Router',
                    render: <TanStackRouterDevtoolsPanel />,
                  },
                ]}
                />
                <Scripts />
              </NavProvider>
            </body>
          
    </html>
  )
}

