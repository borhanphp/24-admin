import React from 'react';

function TextArea(props) {
  return (
    <div class="mb-3">
      <label for="exampleFormControlTextarea1" class="form-label">
        {props.title}
      </label>
      <textarea
        class="form-control"
        id="exampleFormControlTextarea1"
        rows="3"
        value={props.value}
        onChange={props.onChange}
        placeholder={props.placeholder}
      ></textarea>
    </div>
  );
}

export default TextArea;
