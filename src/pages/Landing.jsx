import { useState } from "react";
import Header from "../Components/Header"
import Card from "../Components/Card"
import TodoContainer from "../Components/TodoContainer";
import { useLocation } from "react-router-dom";

function Landing()
{
  const data = useLocation();
 
    return(
         <div className='bg-black p-16'>
         <div className='bg-gray-100 p-10 border rounded-md'>
        {/*Header*/}
        <Header username={data.state.user} />
          
          {/*Card*/}
        <div className="flex justify-between gap-7 my-5 flex-wrap">
          <Card bgcolor={"pink"} title={"23"} subtitle={"Pune"} />
          <Card bgcolor={"skyblue"} title={"May"} subtitle={"08:08:28"} />
          <Card bgcolor={"violet"} title={"Built using"} subtitle={"React"} />
        </div>
            {/*Todo Container*/}
             <TodoContainer/>
      </div>
    </div>
  );
}
export default Landing;