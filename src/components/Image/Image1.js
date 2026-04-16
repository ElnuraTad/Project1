import myImage1 from "../../assets/image1.jpg";
import "./Image1.css";





function Image1(){
    return(
        <div className="image-container">
            <img className="image" src={myImage1} alt="My Image1"/>
        </div>
    );
}


// function Image1() {
//     return (
//       <div className="image-container">
//         <img className="image" src={myImage} alt="My Image" />
//       </div>
//     );
//   }

export default Image1;