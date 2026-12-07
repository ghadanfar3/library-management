const ErrorMessage = ({ message }) => {
  return (
    <div className="mx-auto mt-10 max-w-2xl rounded-xl bg-red-50 p-4 text-center text-red-600">
      {message}
    </div>
  );
};

export default ErrorMessage;
