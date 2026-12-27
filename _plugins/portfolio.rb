# Keep the gem layouts. Choose enhancements from the content of each rendered page.
require 'nokogiri'
require 'uri'

module Portfolio
  def self.render(html, sizes)
    doc = Nokogiri::HTML5(html)
    article = doc.at_css('article') || doc.at_css('body')
    math = article.text.match?(/\\[\[(]/)
    doc.css('script').each do |script|
      next if script['type'] == 'application/ld+json'
      path = script['src'].to_s.split('?').first.to_s
      if path.end_with?('/nav-toggle.js') && doc.at_css('[data-nav-toggle]')
        script['defer'] = 'defer'
      elsif math && (script['id'] == 'MathJax-script' || path.end_with?('/mathjax-setup.js'))
        # The setup script runs before the deferred MathJax bundle.
        next
      else
        script.remove
      end
    end

    doc.css('link[rel="stylesheet"]').each do |link|
      href = link['href'].to_s
      link.remove if href.start_with?('https://', '//') || href.include?('pygments-themes-') || href.include?('email-protect.css')
    end
    doc.css('.contact-icons a').each do |link|
      label = { 'github.com' => 'GitHub', 'www.linkedin.com' => 'LinkedIn' }[URI.parse(link['href']).host]
      link.content = label if label
    end
    doc.css('img').each do |img|
      name = File.basename(img['src'].to_s.split('?').first.to_s)
      next unless sizes.key?(name)
      img['width'], img['height'] = sizes.fetch(name).map(&:to_s)
      img['alt'] = 'Minh Thanh Nguyen' if name == 'minh.jpg'
      img['alt'] = '' if img['alt'] == 'project thumbnail'
      img['loading'] = 'lazy'
      img['decoding'] = 'async'
      img.remove_attribute('onerror')
    end
    doc.at_css('head').add_child(<<~HTML)
      <style>
        body, h1, h2, h3, h4, h5, h6 { font-family: system-ui, sans-serif; }
        .social .contact-icons { display:flex; justify-content:center; gap:1.25rem; font-size:1rem; }
        img.img-fluid { max-width:100%; height:auto; }
        mjx-container[display] { overflow-x:auto; overflow-y:hidden; padding:.25rem 0; }
      </style>
      <noscript><style>
        .navbar-toggler-main { display:none; }
        /* Match the layer of the theme’s !important .collapse rule. */
        @layer components { #navbarNav { display:flex !important; } }
        #navbar .navbar-menu-list { flex-direction:row; flex-wrap:wrap; column-gap:1rem; }
        #navbar.fixed-top { position:static; }
        body.fixed-top-nav { padding-top:0; }
      </style></noscript>
    HTML
    doc.to_html
  end
end

Jekyll::Hooks.register :site, :post_render do |site|
  (site.pages + site.collections.fetch('projects').docs).each do |page|
    next unless page.output_ext == '.html' && page.output.to_s.match?(/<html\b/i)
    page.output = Portfolio.render(page.output, site.config.fetch('image_sizes'))
  end
end
