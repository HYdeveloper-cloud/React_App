// Nav Bar

  
  


export const Nav_Section = () => {
    return (
          <nav>
            <div className="nav_main">
            <h1 className="main_font">BUGATTI</h1>
              <ul className="nav_list">
                <li className="list_item"> <a className="item" >Dashboard</a></li>
                <li className="list_item"> <a className="item" onClick={About()}>About</a></li>
                <li className="list_item"> <a className="item" >Updates</a></li>
                <li className="list_item"> <a className="item" >News</a></li>
                <li className="list_item"> <a className="item" >Contact</a></li>
              </ul>
            </div>
        </nav>
    )
}
export default Nav_Section