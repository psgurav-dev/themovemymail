import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="mt-12">
      <nav className="bg-[hsl(var(--section-header))] text-white py-4">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-8 text-sm">
            <Link to="/usps" className="hover:underline">
              USPS
            </Link>
            <Link to="/post-office" className="hover:underline">
              POST OFFICE
            </Link>
            <Link to="/" className="hover:underline">
              CHANGE OF ADDRESS
            </Link>
            <Link to="/us-mail" className="hover:underline">
              US MAIL
            </Link>
            <Link to="/mail-forwarding" className="hover:underline">
              MAIL FORWARDING
            </Link>
          </div>
        </div>
      </nav>

      <div className="bg-white py-12 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl font-semibold text-foreground mb-4">
            Change Your Us Mail Address Online
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-8">
            Address Change US site is completely independent and not affiliated with any government agency. It helps customers by expert filling service for all your new address changing needs. We currently offer united postal service change of address online & also your local post office with PS FORM 3575. Address Change US is a private business entity, dedicated to helping people who moving save time and money! We prepare and submit your request for you immediately. We are not affiliated with the United States Post Office. When completing your order, addresschangeus.online automatically files your address change requests with the United States Post Office. We pay all USPS®-R fees associated with your free address change! USPS request!
          </p>

          <div className="flex flex-wrap justify-between gap-6 text-sm">
            <Link to="/contact" className="text-primary hover:underline">
              Contact Us
            </Link>
            <Link to="/terms" className="text-primary hover:underline">
              T&C
            </Link>
            <Link to="/faq" className="text-primary hover:underline">
              FAQ
            </Link>
            <Link to="/refund" className="text-primary hover:underline">
              Refund
            </Link>
            <Link to="/privacy" className="text-primary hover:underline">
              Privacy Policy
            </Link>
          </div>

          <div className="mt-8 pt-6 border-t border-border">
            <p className="text-xs text-muted-foreground">
              ALL COPYRIGHT RIGHTS RESERVED 2024 © Change Address US Online. The communication SERVICE™ and USPS® logo, square measure the exclusive property of the u.s. communicating and square measure used on this website solely as a product and services offered by the u.s. communicating.
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              © Copyright © 2021-22 Address Change US Online All Rights Reserved...
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
