function Header() {
  return (
    <>
   <header class="main-header">
    <div class="top-bar">
        <div class="header-left">
            <div class="logo-placeholder">
                <img src="https://img.sanishtech.com/u/3c67fe84539db6b4feca0377bde1e8e0.jpg" alt="logo" />
            </div>
        </div>
        
        <div class="header-center">
            <h1 class="logo-text">LOGO</h1>
        </div>

        <div class="header-right">
            <div class="utility-icons">
                <i class="fa-solid fa-magnifying-glass"></i>
                <i class="fa-regular fa-heart"></i>
                <i class="fa-solid fa-bag-shopping"></i>
                <i class="fa-regular fa-user"></i>
            </div>
            <div class="language-selector">
                <span>ENG</span>
                <i class="fa-solid fa-chevron-down"></i>
            </div>
        </div>
    </div>

    <nav class="nav-primary">
        <ul>
            <button className="link-style-btn" >SHOP</button>
            <button className="link-style-btn" >SKILLS</button>
            <button className="link-style-btn" >ABOUT</button>
            <button className="link-style-btn" >CONTACT</button>
        </ul>
    </nav>

</header>
</>
  );
}

export default Header;
