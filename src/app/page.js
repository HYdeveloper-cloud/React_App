"use server"
import Link from "next/link.js";
// import Nav_Section from "./product/nav.js"
import Hero_Section from "./product/page.js"
// import About from "./about/page.js"


export const page = async () => {

  return (
    <html>
      <body>
      <Link href="/about"> About Section</Link>
      <a href="/about" style={{margin:"20px"}}> About Section</a>
     {/* <Nav_Section />  */}
      <Hero_Section />
      </body>
    </html>
  )
}

export default page;
