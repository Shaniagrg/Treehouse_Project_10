const ValidationErrors = ({ errors }) => {
  //don't display anything if there are no errors
  if (!errors || errors.lenght === 0) {
    return null;
  }
  return (
    <div className="validation--errors">
      <h3>Validation Errors</h3>
        {/*display error messages is something is missing */}
      <ul>
        {errors.map((error, index) => (
          <li key={index}>{error}</li>
        ))}
      </ul>
    </div>
  );
};

export default ValidationErrors;
