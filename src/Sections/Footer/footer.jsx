import { MdMarkEmailUnread } from "react-icons/md";

export default function footer() {
  return (
    <div
      id="footer"
      className="w-full h-fit bg-transparent text-white flex items-center justify-between p-3"
      style={{
        borderTop: ".1px solid grey",
        fontSize: "14px",
        fontFamily: "hero_tag_line",
        
      }}
    >
      <div>&copy; aman@25</div>
      <div>
        <a href="mailto:amanrk0112@gmail.com">
          <MdMarkEmailUnread />
        </a>
      </div>
    </div>
  );
}
