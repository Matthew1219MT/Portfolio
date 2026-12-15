import ReactPlayer from 'react-player';
import './ProjectShowcase.css';
import { useEffect, useState } from 'react';
import { isMobile } from 'react-device-detect';
import { Project, shuffle } from './Utilities';
import { useNavigate } from 'react-router-dom';
import { Card, CardActionArea, CardContent, CardMedia, Typography, Divider, Chip, Skeleton, ImageList, ImageListItem } from '@mui/material';

type Props = {
    project: Project,
    projects: Project[],
    title: string,
    path: string
}

const ProjectShowcase:React.FC<Props> = ({project, projects, title, path}) => {

    const other_projects: Project[] = shuffle(projects.filter((obj) => obj.title !== project.title)).slice(0, (projects.length > 5 ? 5 : projects.length - 1));

    const image_list: string[] = Array.from({ length: project.imageCount }, (_, i) => `${project.gallery}_${i+1}.png`);

    const navigate = useNavigate();

    type SmartCardMediaProps = {
        img: string
    }

    const SmartCardMedia: React.FC<SmartCardMediaProps> = ({img}) => {
        const [loading, setLoading] = useState<boolean>(true);
  
        return <>
          {loading && 
            <Skeleton variant="rectangular" height={140} />
          }
          <CardMedia
            style={loading ? { display: "none" } : {}}
            component="img"
            height="140"
            image={`${import.meta.env.BASE_URL}resources/thumbnail/${img}`}
            alt="project image"
            onLoad={()=>{setLoading(false)}}
          />
        </>
      }

    return <div className='project-showcase-container'>
        <div className='project-showcase-content'>
            {project.video && <div style={{borderRadius: 10, overflow: 'hidden'}}><ReactPlayer src={project.video} controls={true} width="100%" height="auto" style={{aspectRatio: '16 / 9'}}/></div>}
            <Divider className="project-showcase-divider"/>
            <div className='project-showcase-title'>{project.title}</div>
            <Divider className="project-showcase-divider"/>
            <div className="project-showcase-tag-list">
                {project.tools.map((tool, index)=>{
                    return <Chip className='project-showcase-tool-chip' label={tool} key={index}/>
                })}
                {project.languages.length > 0 && <Divider className="project-showcase-divider" orientation="vertical" variant="middle" flexItem/>}
                {project.languages.map((language, index)=>{
                    return <Chip className='project-showcase-language-chip' label={language} key={index}/>
                })}
            </div>
            <Divider className="project-showcase-divider"/>
                {project.date ? <>Project Duration: {project.date}<br></br></> : ""}
                {project.description}
            <Divider className="project-showcase-divider"/>
            <ul>{project.content.map((point, index)=>{
                return <li>{point}</li>
            })}</ul>
            {image_list.length > 0 && <Divider className="project-showcase-divider"/>}
            {image_list.length > 0 && <ImageList variant="masonry" cols={3} gap={8}>
            {image_list.map((image, index) => (
                <ImageListItem key={index}>
                    <img src={`${import.meta.env.BASE_URL}resources/gallery/${project.gallery}/${image}`} alt={image} loading="lazy"/>
                </ImageListItem>
            ))}
            </ImageList>}
            <Divider className="project-showcase-divider"/>
            <button className="project-showcase-button" onClick={()=>{navigate(path)}}>Back to {title}</button>
        </div>
        {!isMobile && <div className='project-showcase-project-list'>
            {other_projects.map((project, index) => {
                return <Card className='project-showcase-project-card' key={index}>
                <CardActionArea onClick={()=>{navigate(`${path}${project.path}`)}}>
                  <SmartCardMedia img={project.img}/>
                  <CardContent style={{backgroundColor: '#363636', color:'white'}}>
                    <Typography gutterBottom variant="h6" component="div">
                        {project.title}
                    </Typography>
                    <div className="academic-projects-chip-container">
                        {project.tools.map((tool, index)=>{
                            return <Chip className='academic-projects-tool-chip' label={tool} key={index}/>
                        })}
                        {project.languages.length > 0 && <Divider className="academic-projects-divider" orientation="vertical" variant="middle" flexItem />}
                        {project.languages.map((language, index)=>{
                            return <Chip className='academic-projects-language-chip' label={language} key={index}/>
                        })}
                    </div>
                  </CardContent>
                </CardActionArea>
              </Card>
            })}
        </div>}
    </div>
}

export default ProjectShowcase;