import Link from "next/link"
import Image from "next/image"


export const Logo = () => {
  return (
<div className="relative">
  <div className="bg-secondary rounded-full p-2 shadow-lg shadow-secondary/50 hover:shadow-secondary/100 transition-shadow duration-300">
    <Link href="/">
      <Image
        src={"/img/logo.png"}
        alt={"logo"}
        width={200}
        height={200}
        priority
        className="rounded-full"
      />
    </Link>
  </div>
</div>

  )
}


