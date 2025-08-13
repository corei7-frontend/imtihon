import React from 'react'

function Header() {
  return (
    <div className="Header">
           <div className="container">
            <div className="row">
                <div className="col-3 d-md-flex d-none"> 
                </div>
                <div className="col-md-9 col-12 text-md-start text-center">
                    <h1 className="text-black display-lg-5 fw-bold   d-flex flex-row justify-content-center align-items-center pt-5">Доставка бесплатно от 1000 ₽</h1>
                </div>
            </div>
           </div>
    </div>
  )
}

export default Header