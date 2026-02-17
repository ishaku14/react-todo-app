function ActionButton({ icon, onClick, variant }) {

  const baseStyles = "group/action p-2 rounded-lg cursor-pointer transiton duration-300";

  const variantStyles = {
    edit: "hover:bg-green-200",
    delete: "hover:bg-red-200"
  }

  return (
    <button
      className={ `${baseStyles} ${variantStyles[variant]}` }
      onClick={ onClick }>

      { icon }

    </button>
  );
}

export default ActionButton;
