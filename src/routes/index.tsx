import AnimatedLink from '#/components/AnimatedLink'
import FeaturedProjects from '#/components/FeaturedProjects'
import HeroSection from '#/components/HeroSection'
import TechStack from '#/components/TechStack'
import { useNav } from '#/context/navContext'
import { createFileRoute } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { FaEnvelope, FaGithub, FaTwitter } from 'react-icons/fa'
import { 
  SiHtml5, 
  SiTailwindcss, 
  SiJavascript, 
  SiTypescript, 
  SiReact, 
  SiNextdotjs, 
  SiFigma,
  SiGit, 
  SiNodedotjs 
} from 'react-icons/si'
import AnimatedContainer from '#/components/AnimatedContainer'
import { QueryClient, queryOptions, useSuspenseQuery, useQueryClient  } from '@tanstack/react-query'
import { fetchProjects } from '#/api/projects'


const projectsQueryOptions = queryOptions({
  queryFn: fetchProjects,
  queryKey: ['projects']
})

export const Route = createFileRoute('/')(
  { component: HomePage ,
    head: ()=>({
      meta: [
        {
          title: 'Where your dreams come to life'
        },
      ]
    }),
    loader: ({ context })=> context.queryClient.ensureQueryData(projectsQueryOptions)
  })

function HomePage() {
  const {data:projects} = useSuspenseQuery(projectsQueryOptions)
  const {isOpen, setIsOpen} = useNav()

  const queryClient = useQueryClient()

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: ['projects'] })
  }
  
  return (
    <main className='relative'>
      <div className={`md:hidden ${isOpen && 'absolute z-20 inset-0 bg-background/40 backdrop-blur-[2px] pointer-events-auto'}`}
      onClick={()=>setIsOpen(false)}></div>
      <HeroSection />
      <hr className="text-text-muted w-full h-0.5 mt-18 mb-18" />
      <FeaturedProjects projects={projects}/>
      <hr className="text-text-muted w-full h-0.5 mt-18 mb-18" />
      <AnimatedContainer
        containerType='section'
        delay={0.3}
        className="page-wrap">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatedContainer
            containerType='div'
            direction='left'
            delay={0.2} 
            className='flex flex-col gap-4'>
            <span className="text-accent-text text-xs"><span className="inline-block mr-2">//</span> ABOUT ME</span>
            <h2 className="text-4xl md:text-3xl lg:text-4xl font-bold text-text-primary max-w-md md:max-w-sm lg:max-w-md">
              Good design isn't just how it looks — it's how it works, performs, and feels.
            </h2>
          </AnimatedContainer>
          <AnimatedContainer
            containerType='div'
            direction='right'
            delay={0.2}
            className='flex flex-col gap-4 mt-4 md:mt-0'>
            <p className="text-text-secondary text-sm leading-relaxed">
              I'm Raphael Onwujekwe — a frontend engineer based in Lagos with 2+ years building fast, accessible, and carefully crafted web products.
              I believe the best interfaces are invisible: they guide users naturally without getting in the way.
            </p>
            <p className="text-text-secondary text-sm leading-relaxed">
              Currently exploring: generative UI, React Server Components, and pushing the edges of what CSS can do. 
              When I'm not coding, I sketch UI concepts, and collect design references obsessively.
            </p>
            <div className="flex items-center gap-6">
              <AnimatedLink 
              classes='flex gap-2 shadow-shadow-medium shadow-lg items-center py-2.5 px-6 rounded-xl
                transition bg-gray-700/30 hover:bg-accent-hover hover:text-background focus:bg-accent-hover focus:text-background active:bg-accent-hover active:text-background text-sm'
              route='/about'
              func={()=> undefined}>Full Bio <ArrowRight size={16} className='shrink-0'/></AnimatedLink>
            </div>
          </AnimatedContainer>
        </div>
      </AnimatedContainer>
      <hr className="text-text-muted w-full h-0.5 mt-18 mb-18" />
      <AnimatedContainer
        containerType='section'
        delay={0.2}
        className="page-wrap flex flex-col gap-3">
            <span className="text-accent-text text-[11px]"><span className="inline-block mr-2">//</span> TECH STACK</span>
            <h2 className="text-3xl font-bold text-text-primary max-w-md">
              Tools I work with
            </h2>
                  <button 
        onClick={handleRefresh}
        className="fixed bottom-4 right-4 bg-accent-primary text-background px-4 py-2 rounded-lg shadow-lg z-50"
      >
        Refresh Data
      </button>
            <div className="py-2">
              <TechStack 
              techStack={
                [
                  { name: 'HTML', icon: SiHtml5, color: '#E34F26' },
                  { name: 'CSS / Tailwind', icon: SiTailwindcss, color: '#06B6D4' },
                  { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
                  { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
                  { name: 'React', icon: SiReact, color: '#61DAFB' },
                  { name: 'Next.js', icon: SiNextdotjs, color: '#000000' },
                  { name: 'Framer Motion', icon: SiFigma, color: '#F24E1E' },
                  { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
                  { name: 'Git / GitHub', icon: SiGit, color: '#F05032' },
                  { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
                ]}
              containerClass={`flex flex-wrap items-center gap-3 mt-9
                transition-transform ease-[cubic-bezier(0.22,1,0.36,1)] duration-500`}
              classes='block bg-surface py-2 px-4 rounded-xl text-text-secondary
                text-xs font-bold border border-text-muted shadow-shadow-medium shadow-lg
                transition-all'
                />
            </div>
      </AnimatedContainer
      
        >
      <hr className="text-text-muted w-full h-0.5 mt-18 mb-18" />
      <section className='page-wrap grid grid-cols-1 md:grid-cols-2 gap-6'>
        <div className='flex flex-col gap-6'>
          <AnimatedContainer
            containerType='div'
            direction='left'
            delay={0.2}
            className="flex flex-col gap-6"
            >
            <span className="text-accent-text text-[11px]"><span className="inline-block mr-2">//</span>CONTACT</span>
            <h2 className="text-2xl md:text-3xl! font-bold text-text-primary max-w-md md:max-w-sm lg:max-w-lg">
              Have a project in mind? Let's build something great.
            </h2>
            <p className="text-text-secondary text-sm leading-relaxed">
              I'm currently open to freelance and full-time opportunities. Whether it's a new product,
              a UI overhaul, or a collaboration — I'd love to hear from you.
            </p>
          </AnimatedContainer>
          {/* Desktop external links */}
          <AnimatedContainer
            containerType='div'
            delay={0.2}
            className='hidden md:grid grid-cols-2 items-center gap-4 w-fit'>
            <a 
              href='https://mail.google.com/mail/?view=cm&fs=1&to=onwujekwechibuzor@gmail.com'
              target='_blank'
              rel='noopener noreferrer'
              className='w-full flex justify-center gap-2 items-center py-2.5 px-6 rounded-xl cursor-pointer
                transition bg-gray-700/30 hover:bg-accent-hover hover:text-background focus:bg-accent-hover 
                focus:text-background active:bg-accent-hover active:text-background shadow-shadow-medium shadow-lg'>
                <FaEnvelope className='shrink-0'/> Get In Touch
            </a>
            <a 
              href='https://x.com/raph_maxi?s=11'
              target='_blank'
              rel='noopener noreferrer'
              className='w-full flex justify-center gap-2 items-center py-2.5 px-6 rounded-xl cursor-pointer
                transition bg-gray-700/30 hover:bg-accent-hover hover:text-background focus:bg-accent-hover 
                focus:text-background active:bg-accent-hover active:text-background shadow-shadow-medium shadow-lg'>
                <FaTwitter className='shrink-0'/> Twitter
            </a>
            <a 
              href='https://github.com/Maxi-raph'
              target='_blank'
              rel='noopener noreferrer'
              className='w-full flex justify-center gap-2 items-center py-2.5 px-6 rounded-xl cursor-pointer
                transition bg-gray-700/30 hover:bg-accent-hover hover:text-background focus:bg-accent-hover 
                focus:text-background active:bg-accent-hover active:text-background shadow-shadow-medium shadow-lg'
               >
                <FaGithub className='shrink-0'/> Github
            </a>
          </AnimatedContainer>
          <hr className="block md:hidden text-text-muted w-full h-0.5" />
        </div>
        <AnimatedContainer
          containerType='div'
          direction='right'
          delay={0.2}
          className='flex flex-col md:text-end gap-4'>
          <div className="flex justify-between md:flex-col md:justify-start gap-2">
            <p className="text-text-muted text-xs">Email</p>
            <p className="text-text-primary text-xs">onwujekwechibuzor@gmail.com</p>
          </div>
          <div className="flex justify-between md:flex-col md:justify-start gap-2">
            <p className="text-text-muted text-xs">Location</p>
            <p className="text-text-primary text-xs">Lagos, Nigeria (Remote, OK)</p>
          </div>
          <div className="flex justify-between md:flex-col md:justify-start gap-2">
            <p className="text-text-muted text-xs">Availability</p>
            <p className="text-text-primary text-xs">
              <span className="inline-block rounded-full w-2 h-2 mr-2
              bg-success shadow-3xl shadow-accent-primary"></span> Available now
            </p>
          </div>
          <hr className="block md:hidden text-text-muted w-full h-0.5 mt-4" />
        </AnimatedContainer>
        {/*Mobile external links*/}
        <AnimatedContainer
          containerType='div'
          delay={0.2}
          className='grid grid-cols-10 md:hidden w-full gap-4'>
          <a 
            href='https://mail.google.com/mail/?view=cm&fs=1&to=onwujekwechibuzor@gmail.com'
            target='_blank'
            rel='noopener noreferrer'
            className='col-span-10 w-full flex gap-2 items-center justify-center py-2.5 px-6 rounded-xl cursor-pointer text-sm
            transition bg-gray-700/30 hover:bg-accent-hover hover:text-background focus:bg-accent-hover focus:text-background
            active:bg-accent-hover active:text-background shadow-shadow-medium shadow-lg'>
              <FaEnvelope className='shrink-0'/> Get In Touch
          </a>
          <a 
           href="https://x.com/raph_maxi?s=11"
           target='_blank' 
           rel='noopener noreferrer'
           className='col-span-5 w-full flex gap-2 items-center justify-center py-2.5 px-6 rounded-xl cursor-pointer text-sm
            transition bg-gray-700/30 hover:bg-accent-hover hover:text-background focus:bg-accent-hover focus:text-background 
            active:bg-accent-hover active:text-background shadow-shadow-medium shadow-lg'>
              <FaTwitter className='shrink-0'/> Twitter
          </a>
          <a 
            href="https://github.com/Maxi-raph"
            target='_blank'
            rel='noopener noreferrer'
            className='col-span-5 w-full flex gap-2 items-center justify-center py-2.5 px-6 rounded-xl cursor-pointer text-sm
            transition bg-gray-700/30 hover:bg-accent-hover hover:text-background focus:bg-accent-hover focus:text-background 
            active:bg-accent-hover active:text-background shadow-shadow-medium shadow-lg'>
              <FaGithub className='shrink-0'/> Github
          </a>
        </AnimatedContainer>
      </section>
      <hr className="text-text-muted w-full h-0.5 mt-10" />
    </main>
  )
}
