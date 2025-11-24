export default function ReservationForm() {
    return(

        <>
        
         <form id="test-form" className="white-popup-block mfp-hide" action="#">
  <div className="popup_box">
    <div className="popup_inner">
      <h3>Check Availability</h3>
      <div className="row">
        <div className="col-xl-6">
          <input id="datepicker" placeholder="Check in date" />
        </div>
        <div className="col-xl-6">
          <input id="datepicker2" placeholder="Check out date" />
        </div>
        <div className="col-xl-6">
          <select className="form-select wide" id="default-select-adult">
            <option data-display="Adult">1</option>
            <option value="1">2</option>
            <option value="2">3</option>
            <option value="3">4</option>
          </select>
        </div>
        <div className="col-xl-6">
          <select className="form-select wide" id="default-select-children">
            <option data-display="Children">1</option>
            <option value="1">2</option>
            <option value="2">3</option>
            <option value="3">4</option>
          </select>
        </div>
        <div className="col-xl-12">
          <select className="form-select wide" id="default-select-roomtype">
            <option data-display="Room type">Room type</option>
            <option value="1">Laxaries Rooms</option>
            <option value="2">Deluxe Room</option>
            <option value="3">Signature Room</option>
            <option value="4">Couple Room</option>
          </select>
        </div>
        <div className="col-xl-12">
          <button type="submit" className="boxed-btn3">Check Availability</button>
        </div>
      </div>
    </div>
  </div>
</form>
        
        </>
     )
}