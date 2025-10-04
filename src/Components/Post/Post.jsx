
import { Link, useNavigate } from 'react-router';


const Post = ({post}) => {
    const{id,title} = post;
    const navigate = useNavigate();
    const handleNavigate = ()=>{
        navigate(`/posts/${id}`)
    }
    
    return (
        <div style={{border:'2px solid red'}}>
            <p>ID:{id}</p>
            <p>Title:{title}</p>
            <Link to={`/posts/${id}`}>
            <button>Show Details</button>
            </Link>
            <button onClick={handleNavigate}>Details of:{id}</button>
        </div>
    );
};

export default Post;