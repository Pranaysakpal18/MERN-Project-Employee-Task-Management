import React, { useState } from "react";
import { IoMdCloseCircle } from "react-icons/io";
import { TiThMenu } from "react-icons/ti";
import SideMenu from "./SideMenu";

const Navbar = ({ activeMenu }) => {
  const [openSideMenu, setOpenSideMenu] = useState(false);

  return (
    <>
      <div className="flex justify-between bg-white border-b border-gray-300 items-center shadow-sm p-4 sticky top-0">
        
        <button
          className="p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:right-2 focus:ring-inset focus:ring-indigo-500 transition-colors text-2xl ml-2 cursor-pointer lg:hidden"
          onClick={() => setOpenSideMenu(!openSideMenu)}
        >
          {openSideMenu ? <IoMdCloseCircle /> : <TiThMenu />}
        </button>
        

        

        <h6 className="mr-4 font-semibold">Expense Tracker</h6>
      

        </div>
      

      {openSideMenu && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div className="relative z-50 w-72 h-full bg-white shadow-xl">
            <button className="absolute top-4 right-4 p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 transition-colors" onClick={()=>setOpenSideMenu(false)}>
              <IoMdCloseCircle className="text-2xl"/>
            </button>

            <div className="pt-16">
            <SideMenu activeMenu={activeMenu} />
          </div>



            </div>
            

            

          
        </div>
      )}
    </>
  );
};

export default Navbar;
