import AnimatedLink from '#/components/AnimatedLink'
import { ArrowRight } from 'lucide-react'
import ProjectCard from '#/components/ProjectCard'
import { projectsArr } from '#/services/projectsArr';
import AnimatedContainer from './AnimatedContainer';
import type { Project } from '#/types';


const FeaturedProjects = ({projects}:{projects:Project[]}) => {
  const featuredProjects = projects.
  filter((p) => p.featured)
  .slice(0,3)
  .sort((a,b) => Number(new Date(b.createdAt).getTime()) -  Number(new Date(a.createdAt).getTime()))


    return ( 
    <>
      <AnimatedContainer 
       containerType='section'
       delay={0.6}
       className={`page-wrap`}>
       <span className="text-accent-text mb-6 text-[11px]">// SELECTED WORK</span>
       <div className="flex flex-wrap justify-between gap-4 items-center mt-2 mb-6">
        <h2 className="font-bold text-text-primary text-2xl md:text-3xl! lg:text-4xl!">Featured Projects</h2>
        <AnimatedLink 
        classes='flex items-center text-accent-primary text-xs font-bold hover:text-accent-hover hover:scale-110 transition'
        route='/projects'
        func={()=> undefined}>All Projects <ArrowRight className='inline-block ml-1 shrink-0' size={14} /></AnimatedLink>
       </div>
       <div className="mt-10 mb-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {featuredProjects.map((project) =>(
         <ProjectCard key={project?.title} title={project?.title} img={project?.thumbnail?.url} id={Number(project?.order)} projectId={project?.documentId} params={{projectId:String(Number(project?.id)) }} stacks={project?.stacks} description={project?.description}/>
         ))}
       </div>
      </AnimatedContainer>
    </>
     );
}
 
export default FeaturedProjects;