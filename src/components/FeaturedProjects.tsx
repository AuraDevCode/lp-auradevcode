import { Link } from "react-router-dom";
import SectionHead from "./SectionHead";
import ProjectIndex from "./ProjectIndex";

const FeaturedProjects = () => (
  <section className="rail">
    <SectionHead label="Portfólio" title="Apps, sistemas e sites. Uma só equipe.">
      <Link to="/portfolio" className="btn-line self-start md:self-auto whitespace-nowrap">
        Ver todos os projetos
      </Link>
    </SectionHead>
    <ProjectIndex limit={4} />
  </section>
);

export default FeaturedProjects;
