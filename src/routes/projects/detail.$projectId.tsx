import { fetchProject, fetchProjects } from '#/api/projects'
import AnimatedContainer from '#/components/AnimatedContainer'
import AnimatedLink from '#/components/AnimatedLink'
import TechStack from '#/components/TechStack'
import { useNav } from '#/context/navContext'
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import { useCallback } from 'react'
import { FaGithub } from 'react-icons/fa'

const projectsQueryOptions = ()=> queryOptions({
  queryKey: ['Projects'],
  queryFn:fetchProjects
})

const projectQueryOptions = (projectId : string)=> queryOptions({
  queryKey: ['Projects', projectId],
  queryFn: ()=> fetchProject(projectId)
})

export const Route = createFileRoute('/projects/detail/$projectId')({
  component: ProjectDetailsPage,
  loader: ({ context, params : { projectId} }) =>{
     context.queryClient.ensureQueryData(projectsQueryOptions())
     context.queryClient.ensureQueryData(projectQueryOptions(projectId))
  }
})

function ProjectDetailsPage() {
   const{projectId} = Route.useParams()
   const {data : projects} = useSuspenseQuery(projectsQueryOptions())
   const sortedProjects = projects.sort((a,b)=> a.order - b.order)
   const {data : project} = useSuspenseQuery(projectQueryOptions(projectId))

   const prevProject = useCallback(()=>{
    const projectIndex = sortedProjects.findIndex(p => p.documentId === projectId)
    return sortedProjects[projectIndex - 1]
   }, [projectId])
   
   const nextProject = useCallback(()=>{
    const projectIndex = sortedProjects.findIndex(p => p.documentId === projectId)
    return sortedProjects[projectIndex + 1]
   }, [projectId])
   
   const {isOpen, setIsOpen} = useNav()

  return(
    <section className='relative'>
      <div className={`md:hidden ${isOpen && 'absolute z-20 inset-0 bg-background/40 backdrop-blur-[2px] pointer-events-auto'}`}
      onClick={()=>setIsOpen(false)}></div>
      <div className="page-wrap mt-28">
        <AnimatedContainer
          containerType='div'
          delay={0.2}>
          <AnimatedLink 
          classes='text-accent-primary text-sm font-bold hover:text-accent-hover hover:scale-95 w-fit transition'
          route='/projects'
          func={()=> undefined}><ArrowLeft className='inline-block mr-1 shrink-0' size={16}/>Back To Projects</AnimatedLink>
          <div className="flex gap-2 items-center mt-4">
            <p className="text-sm text-accent-text">{Number(project?.order) > projects.length ? project?.order : '0' + Number(project?.order)} </p>
            <span className="block w-fit py-1 px-2 rounded-xl border border-border-default
            bg-[color-mix(in_oklab,var(--accent-primary)28%,transparent)] text-text-primary text-[11px] shadow-shadow-medium shadow-lg">{project?.category}</span>
          </div>
          <h1 className='text-2xl md:text-4xl lg:text-5xl w-84 md:w-auto md:max-w-xl lg:max-w-4xl font-extrabold text-text-primary leading-snug mt-6'>{project?.title}</h1>
          <p className="text-text-muted text-sm md:text-[16px]! font-normal mt-6 max-w-lg md:max-w-xl! leading-relaxed">
          {project?.description}
          </p>

          <div className="flex items-center gap-4 mt-6">
            <a 
            className='flex gap-2 items-center py-2.5 px-6 rounded-xl
              transition bg-gray-700/30 hover:bg-accent-hover hover:text-background focus:bg-accent-hover focus:text-background active:bg-accent-hover active:text-background text-sm shadow-shadow-medium shadow-lg'
            href={project?.liveUrl ?? '#'}
            target="_blank"
            rel="noopener noreferrer"><ExternalLink size={16} className='mr-1 shrink-0'/>Live Site</a>
            <a 
            className='flex gap-2 items-center py-2.5 px-6 rounded-xl
              transition bg-gray-700/30 hover:bg-accent-hover hover:text-background focus:bg-accent-hover focus:text-background active:bg-accent-hover active:text-background text-sm shadow-shadow-medium shadow-lg'
            href={project?.githubUrl ?? '#'}
            target="_blank"
            rel="noopener noreferrer"><FaGithub size={16} className='mr-1 shrink-0'/> Github</a>
          </div>
        </AnimatedContainer>      
        <hr className="text-text-muted w-full h-0.5 mt-10 mb-10" />
        <AnimatedContainer
          containerType='div'
          delay={0.4}
          className='bg-surface-elevated border border-border-default rounded-3xl w-full h-[250px] md:h-[400px] lg:h-[500px]'>
          <img src={project?.coverImage?.[0]?.url ?? ''} alt={project?.title} className="w-full h-full object-cover object-top rounded-3xl" />
        </AnimatedContainer>
        <hr className="text-text-muted w-full h-0.5 mt-10 mb-6" />
        <AnimatedContainer
          containerType='div'
          delay={0.2}>
        <hr className="text-text-muted w-[90%] mx-auto h-0.5 mb-6" />
        <div className="w-[90%] mx-auto grid gap-3 space-y-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          <div className="flex flex-col gap-2">
            <span className="text-accent-text text-xs">Role</span>
            <p className="text-text-primary text-sm font-semibold">
             {project?.role}
            </p>
          </div>
          <div className="flex flex-col gap-2 text-end md:text-start! md:mx-auto lg:mx-0">
            <span className="text-accent-text text-xs">Timeline</span>
            <p className="text-text-primary text-sm font-semibold">
             {project?.timeline}
            </p>
          </div>
          <div className="flex flex-col gap-2 md:mx-auto lg:mx-0">
            <span className="text-accent-text text-xs">Type</span>
            <p className="text-text-primary text-sm font-semibold">
              Open Source
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-accent-text text-end md:text-start text-xs">Stack</span>
            <TechStack
              containerClass='flex flex-wrap items-center justify-end md:justify-start gap-4'
              classes='text-accent-text py-1 px-2 text-xs rounded-lg
              text-[10px] font-semibold bg-surface-elevated shadow-shadow-medium shadow-lg'
              techStack={(project?.stacks?.split(',')?.map(name => ({name})) || [])}
            />
          </div>
        </div>
        <hr className="text-text-muted w-[90%] mx-auto h-0.5 mt-6" />
        </AnimatedContainer>
        <hr className="text-text-muted w-full h-0.5 mt-6 mb-10" />
        <AnimatedContainer
          containerType='div'
          delay={0.2}
          className="flex flex-col md:flex-row gap-4 justify-between">
          <span className="md:w-[20%] text-accent-text text-[11px]"><span className="inline-block mr-2">//</span> CHALLENGE</span>
          <div className="flex-1 flex flex-col gap-4">
            <h3 className="text-text-primary text-xl font-bold">
              {project?.challengeTitle}
            </h3>
            <p className="text-sm text-accent-text leading-5">
              {project?.challengeDesc}
            </p>
          </div>
        </AnimatedContainer>
        <hr className="text-text-muted w-full h-0.5 mt-10 mb-10" />
        <AnimatedContainer
          containerType='div'
          delay={0.2}        
          className="flex flex-col md:flex-row gap-4 justify-between">
          <span className="md:w-[20%] text-accent-text text-[11px]"><span className="inline-block mr-2">//</span> SOLUTION</span>
          <div className="flex-1 flex flex-col gap-4">
            <h3 className="text-text-primary text-xl font-bold">
              {project.solutionTitle}
            </h3>
            <p className="text-sm text-accent-text leading-5">
              {project?.solutionDesc}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.solutionCards?.map(item =>(
                <div key={item.title} className="flex flex-col gap-2 p-4 bg-surface-elevated border border-border-default rounded-xl">
                  <h4 className="font-bold text-[14px]">{item.title}</h4>
                  <p className="text-accent-text text-[11px]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedContainer>
        <hr className="text-text-muted w-full h-0.5 mt-10 mb-10" />
        <AnimatedContainer
          containerType='div'
          delay={0.2}
          className="flex flex-col gap-4">
          <span className="md:w-[20%] text-accent-text text-[11px]"><span className="inline-block mr-2">//</span> GALLERY</span>
          <div className="grid grid-cols-12 gap-4">
            <AnimatedContainer
              containerType='div'
              delay={0.3}
              className="bg-surface-elevated border border-border-default rounded-3xl col-span-12 row-span-16">
              <img src={project?.gallery?.[0]?.url} alt='' className="w-full h-full object-cover rounded-3xl" />
            </AnimatedContainer>
            <div className="col-span-12 row-span-12 grid grid-cols-1 md:grid-cols-2 gap-4">
              <AnimatedContainer
                containerType='div'
                delay={0.6}
                className="bg-surface-elevated border border-border-default rounded-3xl col-span-1 row-span-12 md:col-span-1 md:row-span-12">
                <img src={project?.gallery?.[1]?.url} alt='' className="w-full h-full object-cover rounded-3xl" />
              </AnimatedContainer>
              <AnimatedContainer
                containerType='div'
                delay={0.9}        
                className="bg-surface-elevated border border-border-default rounded-3xl col-span-1 row-span-12 md:col-span-1 md:row-span-12">
                <img src={project?.gallery?.[2]?.url} alt='' className="w-full h-full object-cover rounded-3xl" />
              </AnimatedContainer>
            </div>
          </div>
        </AnimatedContainer>
        <hr className="text-text-muted w-full h-0.5 mt-10 mb-10" />
        <AnimatedContainer
          containerType='div'
          delay={0.2}
          className="flex flex-col md:flex-row gap-4 justify-between">
          <span className="md:w-[20%] text-accent-text text-[11px]"><span className="inline-block mr-2">//</span> RESULTS</span>
          <div className="flex-1 flex flex-col gap-4">
            <h3 className="text-text-primary text-xl font-bold">
              {project.resultsTitle}
            </h3>
            <p className="text-sm text-accent-text leading-5">
              {project?.resultsDesc}
            </p>
          </div>
        </AnimatedContainer>
        <hr className="text-text-muted w-full h-0.5 mt-10 mb-10" />
        <AnimatedContainer
          containerType='div'
          delay={0.2}
          className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatedLink 
          classes={`${Number(project?.order) <= 0 && 'opacity-50 cursor-not-allowed'}
          flex flex-col gap-2 p-4 bg-surface-elevated 
          border border-border-default rounded-3xl shadow-shadow-medium shadow-lg`}
          route='/projects/detail/$projectId'
          params={{projectId: prevProject()?.documentId }}
          func={()=>undefined}
          disabled={Number(project?.order) <= 0}>
            <div className="flex gap-2 items-center">
              <ArrowLeft size={16} className='text-accent-primary shrink-0'/>
              <div className='flex flex-col gap-4'>
                <h4 className="font-bold text-[11px] text-text-muted">Previous</h4>
                <p className="text-accent-text text-[14px]">{prevProject()?.title || '— None'}</p>
              </div>
            </div>
          </AnimatedLink>
          <AnimatedLink 
          classes={`${Number(project?.order) >= projects.length - 1 && 'opacity-50 cursor-not-allowed'}
          flex flex-col items-end gap-2 p-4 bg-surface-elevated 
          border border-border-default rounded-3xl shadow-shadow-medium shadow-lg`}
          route='/projects/detail/$projectId'
          params={{projectId: nextProject()?.documentId }}
          func={()=>undefined}
          disabled={Number(project?.order) >= projects.length - 1}>
            <div className="flex gap-2 items-center">
              <div className='flex flex-col items-end gap-4'>
                <h4 className="font-bold text-[11px] text-text-muted">Next</h4>
                <p className="text-accent-text text-[14px]">{nextProject()?.title || '— None'}</p>
              </div>
              <ArrowRight size={16} className='text-accent-primary shrink-0'/>
            </div>
          </AnimatedLink>
        </AnimatedContainer>
        <hr className="text-text-muted w-full h-0.5 mt-10 mb-10" />
      </div>
    </section>
  )
}
