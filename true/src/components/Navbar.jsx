import React from 'react'

function Navbar() {
  return (
    <div className="Navbar">
        <div className="container">
           <div className="d-flex flex-wrap  flex-row justify-content-around gap-1  align-items-center">
             <div className="d-flex align-items-center ">
                  <img className='img-fluid' src="./img/smile.png" alt="" />
                  <h5 className="fw-bolder d-xl-flex d-none">северяночка</h5>
             </div> 
               <div className="d-sm-flex d-block text-sm-start text-center">
               <div> 
                     <button className=" d-md-flex d-none border-0 n-button px-3 text-light d-flex align-items-center   py-2  rounded-2"><i class="fa-solid fa-bars"></i> <p className=' d-xl-flex d-none align-items-center   pt-3 ps-2'>Каталог</p></button>
                </div>
           <div>
              <input icon className="py-2 rounded-2 n-input ms-3  ps-2" type="text" placeholder="Найти товар" /> <i class="fa-solid fa-magnifying-glass nn-input fs-5 pt-2 "></i>
           </div>
               </div>
               <div className="font-icon d-flex justify-content-around align-items-center gap-3">
              <div className="d-flex text-center d-md-flex d-none flex-row flex-column align-items-center pt-3">
                 <i class="fa-regular fa-heart fs-5"></i>
                 <p className="fw-normal n-text">Избранное</p>
              </div>
              <div className="d-flex text-center d-md-flex d-none flex-row flex-column align-items-center pt-3">
                 <i class="fa-solid fa-box fs-5"></i>
                 <p className="fw-normal n-text">Заказы</p>
              </div>
              <div className="d-flex text-center d-md-flex d-none flex-row flex-column align-items-center pt-3">
                 <i class="fa-solid fa-cart-shopping fs-5"></i>
                 <p className="fw-normal n-text">Корзина</p>
                 </div>
              </div>
              <div className="img d-md-flex d-none gap-3  align-items-center   ">
                <img src="./img/nimg.png" alt="" className="img-fluid  " />
              <p className="fw-normal fs-5 pt-3  d-xl-flex d-none">Алексей</p>
              <h4  className="ps-2"><i class="fa-solid fa-angle-down d-xl-flex d-none"></i></h4>
              </div>
           </div>
        </div>
    </div>
  )
}

export default Navbar