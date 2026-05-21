function Button({ label, variant, size, diabled }) { 

 return ( 

 <div> 
  <button className={`btn btn-${variant} btn-${size}`} disabled={diabled}>
    {label}
  </button>
 </div> 

 ); 
} 

export default Button;