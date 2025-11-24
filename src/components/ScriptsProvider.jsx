'use client';
import Script from 'next/script';

export default function ScriptsProvider() {
  return (
    <>
      {/* jQuery et Modernizr en premier */}
      <Script src="/js/vendor/jquery-1.12.4.min.js" strategy="beforeInteractive" />
      <Script id="jquery-global" strategy="beforeInteractive">
        {`window.$ = window.jQuery = jQuery;`}
      </Script>
      <Script src="/js/vendor/modernizr-3.5.0.min.js" strategy="beforeInteractive" />

      {/* Plugins et scripts dépendants de jQuery */}
      <Script src="/js/popper.min.js" strategy="afterInteractive" />
      <Script src="/js/bootstrap.min.js" strategy="afterInteractive" />
      <Script src="/js/owl.carousel.min.js" strategy="afterInteractive" />
      <Script src="/js/isotope.pkgd.min.js" strategy="afterInteractive" />
      <Script src="/js/ajax-form.js" strategy="afterInteractive" />
      <Script src="/js/waypoints.min.js" strategy="afterInteractive" />
      <Script src="/js/jquery.counterup.min.js" strategy="afterInteractive" />
      <Script src="/js/imagesloaded.pkgd.min.js" strategy="afterInteractive" />
      <Script src="/js/scrollIt.js" strategy="afterInteractive" />
      <Script src="/js/jquery.scrollUp.min.js" strategy="afterInteractive" />
      <Script src="/js/wow.min.js" strategy="afterInteractive" />
      <Script src="/js/nice-select.min.js" strategy="afterInteractive" />
      <Script src="/js/jquery.slicknav.min.js" strategy="afterInteractive" />
      <Script src="/js/jquery.magnific-popup.min.js" strategy="afterInteractive" />
      <Script src="/js/plugins.js" strategy="afterInteractive" />
      <Script src="/js/gijgo.min.js" strategy="afterInteractive" />
      <Script src="/js/contact.js" strategy="afterInteractive" />
      <Script src="/js/jquery.ajaxchimp.min.js" strategy="afterInteractive" />
      <Script src="/js/jquery.form.js" strategy="afterInteractive" />
      <Script src="/js/jquery.validate.min.js" strategy="afterInteractive" />
      <Script src="/js/mail-Script.js" strategy="afterInteractive" />
      <Script src="/js/main.js" strategy="afterInteractive" />
    </>
  );
}
