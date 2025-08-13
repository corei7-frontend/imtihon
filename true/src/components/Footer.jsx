import React from "react";

function Footer() {
  return (
    <div className="Footer  my-5">
      <div className="container">
        <div className="row d-md-flex d-none align-items-center justify-content-around">
          <div className="col-xl-1 col-1">
            <img className="img-fluid" src="./img/smiles.png" alt="" />
          </div>
          <div className="col-xl-7 col-lg-6 col-6 px-5">
            <div className="navbar-nav d-flex flex-wrap  justify-content-around  flex-row">
            <p className="texts p-0 m-0 ps-0">О компании</p>
            <p className="texts p-0 m-0 ps-0">Контакты</p>
            <p className="texts p-0 m-0 ps-0">Вакансии</p>
            <p className="texts p-0 m-0 ps-0">Статьи</p>
            <p className="texts p-0 m-0 ps-0">Политика обработки персональных данных</p>
            </div>
          </div>
          <div className="col-xl-2 col-lg-1 col-1 d-xl-flex  d-block pb-3  gap-2">
            <div className="d-flex gap-2 pt-2">
              <img className="img-fluid" src="./img/instagramm.png" alt="" />
              <img src="./img/vk.png" alt="" className="img-fluid" />
            </div>
            <div className="d-flex gap-2 pt-2">
              <img src="./img/facebook.png" alt="" className="img-fluid" />
              <img src="./img/ok.png" alt="" className="img-fluid" />
            </div>
          </div>
          <div className="col-xl-2 col-lg-3 col-4 pt-2 "> 
              <h5 className="fw-normal">
                <i class="fa-solid fa-phone"></i> 8 800 777 33 33
              </h5>
              <p className="texts">
              Дизайн <span className="fw-bold fs-5">zasovskiy</span>
            </p> 
          </div>   
        </div>
        <div className="d-md-none  text-md-start text-center flex-row justify-content-center  d-flex">
             <div className="font-icon d-flex justify-content-around align-items-center gap-3">
                <div className="d-flex flex-column pt-2 ">
                <i class="fa-solid fa-bars fs-4"></i>
                <p>Каталог</p>
                </div>
                 <div className="d-flex text-center flex-row flex-column align-items-center pt-3">
                    <i class="fa-regular fa-heart fs-5"></i>
                    <p className="fw-normal n-text">Избранное</p>
                 </div>
                 <div className="d-flex text-center flex-row flex-column align-items-center pt-3">
                    <i class="fa-solid fa-box fs-5"></i>
                    <p className="fw-normal n-text">Заказы</p>
                 </div>
                 <div className="d-flex text-center flex-row flex-column align-items-center pt-3">
                    <i class="fa-solid fa-cart-shopping fs-5"></i>
                    <p className="fw-normal n-text">Корзина</p>
                    </div>
                 </div>
                 <div className="img gap-3  align-items-center   ">
                   <img src="./img/nimg.png" alt="" className="img-fluid  " /> 
                 <h4  className="ps-2"><i class="fa-solid fa-angle-down d-xl-flex d-none"></i></h4>
                 </div>
         </div>
      </div>
    </div>
  );
}

export default Footer;
