function Footer() {
  return (
<footer class="footer">
    <div class="footer-top">
        <div class="newsletter">
            <h3>BE THE FIRST TO KNOW</h3>
            <p>Sign up for updates from mettā muse.</p>
            <div class="subscribe-box">
                <input type="email" placeholder="Enter your e-mail..."></input>
                <button>SUBSCRIBE</button>
            </div>
        </div>

        <div class="contact-currency">
            <div class="contact-info">
                <h3>CONTACT US</h3>
                <p>+44 221 133 5360</p>
                <p>customercare@mettamuse.com</p>
            </div>
            <div class="currency-info">
                <h3>CURRENCY</h3>
                <div class="currency-selector">
                    <img src="https://flagcdn.com/w20/us.png" alt="USA" /> &bull; USD 
                </div>
                <small>Transactions will be completed in Euros and a currency reference is available on hover.</small>
            </div>
        </div>
    </div>

    <hr class="divider"/>

    <div class="footer-bottom">
        <div class="footer-column">
            <h3>mettā muse</h3>
            <ul>
                <li>About Us</li>
                <li>Stories</li>
                <li>Artisans</li>
                <li>Boutiques</li>
                <li>Contact Us</li>
                <li>EU Compliances Docs</li>
            </ul>
        </div>

        <div class="footer-column">
            <h3>QUICK LINKS</h3>
            <ul>
                <li>Orders & Shipping</li>
                <li>Join/Login as a Seller</li>
                <li>Payment & Pricing</li>
                <li>Return & Refunds</li>
                <li>FAQs</li>
                <li>Privacy Policy</li>
                <li>Terms & Conditions</li>
            </ul>
        </div>

        <div class="footer-column">
            <div class="socials">
                <h3>FOLLOW US</h3>
                <div class="icons">
                    <i class="fa-brands fa-instagram"></i>
                    <i class="fa-brands fa-linkedin"></i>
                </div>
            </div>
            <div class="payment-methods">
                <h3>mettā muse ACCEPTS</h3>
                <div class="payment-icons">
                    <span class="pay-box">G Pay</span>
                    <span class="pay-box">Mastercard</span>
                    <span class="pay-box">PayPal</span>
                    <span class="pay-box">Amex</span>
                    <span class="pay-box">Apple Pay</span>
                    <span class="pay-box">O Pay</span>
                </div>
            </div>
        </div>
    </div>
    <div class="copyright">
        Copyright © 2023 mettamuse. All rights reserved.
    </div>
</footer>

  );
}

export default Footer;
