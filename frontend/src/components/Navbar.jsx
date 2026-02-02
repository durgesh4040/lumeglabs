import { Button } from "./ui/button";
import { useState } from "react";
import { CreateJobModal } from "./Modal";

export default function Navbar(){
      const [open, setOpen] = useState(false);
 return(
        <div className="flex justify-between bg-white  border border-shadow  w-full" >
            <div className="text-blue-700 font-3xl m-3 font-extrabold">Jobs</div>
              <div className="m-3">
             <Button className="bg-blue-700 hover:bg-blue-400" 
              onClick={() => setOpen(true)}
             >
                Create Jobs
             </Button>
             </div>
               <CreateJobModal open={open} setOpen={setOpen} />
        </div>
    )
}