import Link from "next/link";

const Header = ({ title, linkTitle, linkHref }) => {
  return (
    // selain pakai dibawah ini bisa juga langsung pakai <a> gak usah pakai <link>
    <div className="flex justify-between items-center mb-4 px-4">
      <h1 className="text-xl font-bold">{title}</h1>

      {linkHref && linkTitle ?
      <Link href={linkHref} className="text-blue-500 text-sm underline hover:text-amber-300">
        {linkTitle}
      </Link>
      : null
    }
    </div>
  );
};



export default Header;