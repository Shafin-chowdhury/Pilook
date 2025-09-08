import Link from "next/link"
import Image from "next/image"

const Logo = () => {
  return (
    <Link href="/">
      <Image
       priority
        className="max-w-[100px] md:max-w-[90px]"
        src="/Logo.png"
        alt="Logo"
        height={80}
        width={125}
      />
    </Link>
  )
}

export default Logo