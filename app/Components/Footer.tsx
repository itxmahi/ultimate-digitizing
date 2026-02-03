export default function Footer() {
    return (
        <footer className="pro-footer">
            <div className="footer-container">
                <div className="footer-col">
                    <h3>Ultimate Digitizing</h3>
                    <p>
                        Premium embroidery digitizing services delivering clean,
                        production-ready stitch files with fast turnaround and
                        professional quality.
                    </p>
                </div>

                <div className="footer-col">
                    <h4>Services</h4>
                    <ul>
                        <li>Logo Digitizing</li>
                        <li>3D Puff Digitizing</li>
                        <li>Applique Embroidery</li>
                        <li>Patch Digitizing</li>
                        <li>Vector to Embroidery</li>
                        <li>Custom Design</li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h4>Contact</h4>
                    <p>📱 WhatsApp: +92 258 062306</p>
                    <p>✉️ Email: saadkambohofficial@gmail.com</p>
                    <p>🌍 Worldwide Service</p>
                </div>
            </div>

            <div className="footer-bottom">
                © {new Date().getFullYear()} Ultimate Digitizing. All rights reserved.
            </div>
        </footer>
    );
}