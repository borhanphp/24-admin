// import React from "react";

// function Input({
//   icon,
//   label,
//   error,
//   divClass,
//   class: className,
//   placeholder,
//   multiple,
//   width,
//   disabled,
//   ...rest
// }) {
//   return (
//     <div className="mb-4">
//       <div className={`${divClass} input-wrapper w-75`}>
//         {label && <label className="input-label mb-2">{label}</label>}
//         {icon && <span className="material-symbols-outlined icon">{icon}</span>}
//         <input
//           {...rest}
//           className={`form-control form-control-with-icon ${className}`}
//           placeholder={placeholder}
//           multiple={multiple}
//           style={{ width: width }}
//           disabled={disabled}
//         />
//       </div>
//       {error && <p className="warning mt-2">*** {error}</p>}
//     </div>
//   );
// }

// export default Input;

import React from "react";

const Input = React.forwardRef(({ label, error, icon, ...rest }, ref) => {
  return (
    <div className="mb-3">
      {label && <label className="form-label">{label}</label>}
      <div className="input-group">
        {icon && (
          <span className="input-group-text">
            <i className="material-icons">{icon}</i>
          </span>
        )}
        <input ref={ref} {...rest} className="form-control" />
      </div>
      {error && <small className="text-danger">{error}</small>}
    </div>
  );
});

export default Input;
