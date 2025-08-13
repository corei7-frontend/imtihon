import React from 'react'

function Location() {
  return (
    <div className="Location py-5 my-5">
        <div className="container">
            <h2 className="fw-bold py-5">Наши магазины</h2>
            <div className="d-flex flex-wrap gap-4 my-3">
                <button className="button border-0 py-2 px-3 rounded-2">п.Щельяюр</button>
                <button className="button border-0 py-2 px-3 rounded-2">д.Вертеп</button>
                <button className="button border-0 py-2 px-3 rounded-2">с.Краснобор</button>
                <button className="button border-0 py-2 px-3 rounded-2">д.Диюр</button>
            </div>
            <div className="row">
                 <div className="col-12">
                    <img className="imgluid " src="./img/xarita.png" alt="" />
                 </div>
            </div>
        </div>
    </div>
  )
}

export default Location