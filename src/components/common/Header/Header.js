import "./Header.css";
import "./HeaderResponsive.css";
const logoUrl = new URL("./images/logo.png", import.meta.url).href;

export function Header() {
	return `
    <header class="header">
      <div class="container">
        <nav class="nav">

	  			<a href="#/">
            <img src="${logoUrl}" alt="Logo" />
          </a>

	  			<ul class="nav__list">
	    			<li><a href="#/" class="nav_link">Home</a></li>
	    			<li><a href="#/page-1" class="nav_link">Page 1</a></li>
	    			<li><a href="#/page-2" class="nav_link">Page 2</a></li>
	    			<li><a href="#/page-3" class="nav_link">Page 3</a></li>
          </ul>

	  			<div class="nav__icon">                                                                  
	    			<button class="mobile-nav-btn">
	      			<div class="nav-icon"></div>
	    			</button>
	  			</div>

        </nav>
      </div>
    </header>

    <div class="mobile-nav">                                                                        
      <ul class="mobile-nav__list">
        <li><a href="#/">Home</a></li>
				<li><a href="#/page-1">Page 1</a></li>
				<li><a href="#/page-2">Page 2</a></li>
				<li><a href="#/page-3">Page 3</a></li>
      </ul>
    </div>
  `;
}