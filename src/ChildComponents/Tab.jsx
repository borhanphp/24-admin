import { MdEditDocument } from "react-icons/md";

function Tab(props) {
  return (
    <div
      className={`shadow-sm rounded bg-white p-2 border-4 border-start  mb-2 ${props.class}`}
    >
      <div className="row align-items-center">
        <div className="col-8 d-flex align-items-center">
          <p className={`my-2 py-1 ${props.fontClass}`}>{props.title}</p>
        </div>
        <div className="col-4 d-flex align-items-center justify-content-end profile-action-btn">
          <button onClick={props.onClick} className="btn text-danger ">
            <MdEditDocument />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Tab;
