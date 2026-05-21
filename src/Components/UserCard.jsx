function UserCard({ name, role, avatarUrl, isOnline=false }) { 

 return ( 

 <div> <br/>
  <h2>{name}</h2> 
  <p>Rola: {role}</p> 
  <img src={avatarUrl} alt={`${name}'s avatar`} /> 
    <p>Status: {isOnline ? 'Online' : 'Offline'}</p>
 </div> 

 ); 
} 

export default UserCard;