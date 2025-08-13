import React from "react";

function Sayohat() {
  return (
    <div className="Sayohat pb-5 mb-5">
      <div className="container ">
        <h1 className="text-dark fw-bolder pt-5 mt-5 pb-5 text-xl-start text-center">Специальные предложения</h1>
        <div className="row mb-5 d-flex flex-wrap flex-row justify-content-around  justify-content-center  m-xl-0 m-auto">
          <div className="col-xl-6 col-12 d-flex flex-row justify-content-xl-start mt-xl-0 mt-3 justify-content-center">
            <div className="radiusi rounded-3 d-flex justify-content-around">
              <div className="col-sm-6 col-12 px-4 pt-4 text-sm-start text-center">
                <h4 className="fw-bolder">Оформите карту «Северяночка»</h4>
                <p className="">И получайте бонусы при покупке в магазинах и на сайте</p>
              </div>
              <div className="col-6 d-sm-flex d-none pt-3 ">
                <img className="img-fluid" src="./img/imgi-1.png" alt="" />
              </div>
            </div>
          </div>
          <div className="col-xl-6 col-12 d-flex flex-row justify-content-xl-start mt-xl-0 mt-3 justify-content-center">
            <div className="radiusiy rounded-3 d-flex justify-content-around">
              <div className="col-sm-6 col-12 px-4 pt-5 text-sm-start text-center">
                <h4 className="fw-bolder"> Покупайте акционные товары</h4>
                <p className=""> И получайте вдвое больше бонусов</p>
              </div>
              <div className="col-6 d-sm-flex d-none pt-3 ">
                <img className="img-fluid" src="./img/imgi-2.png" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sayohat;
