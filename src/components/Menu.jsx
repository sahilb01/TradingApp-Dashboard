export default function Menu() {
    function handleProfileClick(){
        console.log('profile')
    }
  return (
    <>
      <div className="menu-container">
        <img src="media/images/logo.svg"  style={{ width: "100px" }} />
        <div className="menus">
          <ul>
            <li>
              <p>Dashboard</p>
            </li>
            <li>
              <p>Orders</p>
            </li>
            <li>
              <p>Holdings</p>
            </li>
            <li>
              <p>Positions</p>
            </li>
            <li>
              <p>Funds</p>
            </li>
            <li>
              <p>Apps</p>
            </li>
          </ul>
          <hr />
          <div className="profile" onClick={handleProfileClick}>
            <div className="avatar">ZU</div>
            <p className="username">USERID</p>
          </div>
        </div>
      </div>
    </>
  );
}
