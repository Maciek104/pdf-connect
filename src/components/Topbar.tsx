import logoIcon from "../assets/icons/picture_as_pdf.svg";

function Topbar() {
  return (
    <div className="
      flex
      shrink-0
      items-center
      justify-center
      w-full
      h-16
      bg-linear-to-r from-purple-900 to-purple-800
    ">
      <h1 className="
        ml-auto
        mr-auto
        text-purple-100
        text-2xl
        font-bold
      ">
        <img src={logoIcon} alt="logo icon" className="w-7 h-7 inline-block mr-2" />
        PDF-Connect
      </h1>
    </div>
  )
}

export default Topbar;