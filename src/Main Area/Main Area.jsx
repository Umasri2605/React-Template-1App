import "./MainArea.css"
function MainArea(){
    return (
       <div style={{display:"flex",alignItems:"center"}}>
         <div style={{fontSize:"1.5em",display:"flex",flexDirection:"column"}}> 
        <div style={{alignItems:"center",marginLeft:"450px"}}>
            <h2>India's #1 Premium Training Institute</h2>
        </div>
        <div style={{justifyItems:"center",fontSize:"3em",marginLeft:"90px"}}>
            <h1 style={{margin:"0px"}}>Learn.Build.Get.Job</h1>
        </div>
        <div style={{width:"50%",marginLeft:"30px",marginTop:"50px"}}>
        <c>100000+ uplifted through our hybrid classroom & online training, enriched by real-time projects and job support.</c>
           </div>
        <div style={{ display:"flex",width:"700px",marginLeft:"650px",gap:"10px",marginTop:"40px"}}>
        <button id="d2"><h3>Join Free Demo</h3></button>
        <button id="d3"><h3>Contact Course Advisor</h3></button>
        </div>
       
        </div> 
    </div>
    )

}
export default MainArea;