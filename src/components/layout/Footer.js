"use client";

import Link from "next/link";
import { Zap, Send, Phone, Mail, MapPin, ShieldCheck, Truck, Clock, MessageCircle } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="shopmate-footer-footmain">
      {/* Top Value Badges Bar */}
      <div className="shopmate-footer-top-footmain">
        <div className="container">
          <div className="row g-4 justify-content-center">
            <div className="col-lg-4 col-md-6 col-12">
              <div className="shopmate-badge-card-footmain">
                <Truck size={24} className="shopmate-badge-icon-footmain" />
                <div>
                  <strong>Nationwide Delivery</strong>
                  <small>Fast shipping across all cities in Pakistan</small>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-12">
              <div className="shopmate-badge-card-footmain">
                <ShieldCheck size={24} className="shopmate-badge-icon-footmain" />
                <div>
                  <strong>Safe & Secure Checkout</strong>
                  <small>Cash on Delivery & online payments</small>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-12">
              <div className="shopmate-badge-card-footmain">
                <Clock size={24} className="shopmate-badge-icon-footmain" />
                <div>
                  <strong>24/7 Dedicated Support</strong>
                  <small>We are here to assist you anytime</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Newsletter */}
      <div className="shopmate-footer-body-footmain">
        <div className="container">
          <div className="row g-4">
            {/* Brand Info & Social Links */}
            <div className="col-lg-4 col-12">
              <div className="shopmate-brand-col-footmain">
                {/* Logo */}
                <Link href="/" className="shopmate-logo-shdad" aria-label="Al Raheem Fashion home">
                  <img
                    src="/logomini.png"
                    alt="Al Raheem Fashion"
                    style={{ width: "50px", height: "auto", objectFit: "contain" }}
                  />
                  <span className="shopmate-logo-text-shdad header-logoad">Al Raheem Fashion</span>
                </Link>
                <p className="shopmate-brand-desc-footmain">
                  Pakistan's premier destination for quality products. Experience simple shopping, unbeatable prices, and guaranteed customer satisfaction.
                </p>

                {/* Social Media Links */}
                <div className="shopmate-social-box-footmain">
                  <strong className="shopmate-social-title-footmain">Follow Us</strong>
                  <div className="shopmate-social-links-footmain">
                    <a
                      href="https://www.instagram.com/clothingoutfits499"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="shopmate-social-btn-footmain shopmate-social-instagram-footmain"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                      <span>Instagram</span>
                    </a>

                    <a
                      href="https://vt.tiktok.com/ZSsLCwcjp/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="TikTok"
                      className="shopmate-social-btn-footmain shopmate-social-tiktok-footmain"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                      </svg>
                      <span>TikTok</span>
                    </a>

                    <a
                      href="https://whatsapp.com/channel/0029VbCpdCpF6sn5vN7JK92g"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp Channel"
                      className="shopmate-social-btn-footmain shopmate-social-whatsapp-footmain"
                    >
                      <MessageCircle size={18} />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links Column 1 */}
            <div className="col-lg-2 col-md-4 col-6">
              <div className="shopmate-links-col-footmain">
                <h4 className="shopmate-title-footmain">Shop</h4>
                <ul className="shopmate-list-footmain">
                  <li><Link href="/products">All Products</Link></li>
                  <li><Link href="/categories">Categories</Link></li>
                  <li><Link href="/search">Search Products</Link></li>
                  <li><Link href="/cart">My Cart</Link></li>
                </ul>
              </div>
            </div>

            {/* Quick Links Column 2 */}
            <div className="col-lg-2 col-md-4 col-6">
              <div className="shopmate-links-col-footmain">
                <h4 className="shopmate-title-footmain">Company</h4>
                <ul className="shopmate-list-footmain">
                  <li><Link href="/about">About Us</Link></li>
                  <li><Link href="/contact">Contact Us</Link></li>
                  <li><Link href="/faqs">FAQs</Link></li>
                  <li><Link href="/privacy-policy">Privacy Policy</Link></li>
                  <li><Link href="/terms-and-conditions">Terms of Service</Link></li>
                </ul>
              </div>
            </div>

            {/* Quick Links Column 3 */}
            <div className="col-lg-2 col-md-4 col-6">
              <div className="shopmate-links-col-footmain">
                <h4 className="shopmate-title-footmain">Account</h4>
                <ul className="shopmate-list-footmain">
                  <li><Link href="/account">My Account</Link></li>
                  <li><Link href="/account/orders">Order History</Link></li>
                  <li><Link href="/login">Log In</Link></li>
                  <li><Link href="/signup">Create Account</Link></li>
                </ul>
              </div>
            </div>

            {/* Contact Info */}
            <div className="col-lg-2 col-md-6 col-6">
              <div className="shopmate-links-col-footmain">
                <h4 className="shopmate-title-footmain">Contact</h4>
                <ul className="shopmate-contact-list-footmain">
                  <li>
                    <MapPin size={16} />
                    <span>Karachi, Pakistan</span>
                  </li>
                  <li>
                    <Phone size={16} />
                    <span>+92 300 3911486</span>
                  </li>
                  <li>
                    <Mail size={16} />
                    <span>alraheemfashion7@gmail.com</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="shopmate-footer-bottom-footmain">
        <div className="container">
          <div className="shopmate-bottom-inner-footmain">
            <span>© {year} Al Raheem Fashion. Designed by <a href="https://badrwebsite.vercel.app/" target="_blank" rel="noopener noreferrer">Badr Website Consultant</a>.</span>

            <div className="shopmate-pay-badges-footmain">
              <span>Cash on Delivery</span>
              <span className="shopmate-dot-footmain">•</span>
              <span>Debit / Bank Transfer</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}