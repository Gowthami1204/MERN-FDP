import { Link } from "react-router-dom";
import './FunctionalComponent/Navbar.css';


const Navebar = () => {
  return (
    
      <nav>
        <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/class-com">Learn React</Link></li>
        <ol><div>
          <li><Link to="/use-state">StateEg</Link></li>
          <li><Link to="/use-effect">Effect</Link></li>
          <li><Link to="/use-reft">useRef</Link></li>
          <li><Link to="/use-effect">EffectWithAPI</Link></li>
          <li><Link to="/use-ref">useRef</Link></li>
          
        </div></ol>
        <li>contact</li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        

    
        

        </ul>
      </nav>
  
  );
};
export default Navebar;
