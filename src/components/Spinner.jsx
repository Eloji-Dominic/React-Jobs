import ClipLoader from "react-spinners/ClipLoader";

const override = {
  display: 'block',
  margin: "100px auto",
}

const Spinner = ({loading}) => {
  return (
    <div className="mx-auto block">
      <ClipLoader
        color="rgb(67, 56, 202)"
        loading={loading}
        cssOverride={override}
        size={150}
      />
    </div>
  );
}

export default Spinner;