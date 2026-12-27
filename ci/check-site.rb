require 'nokogiri'
require 'pathname'
require 'uri'
require 'yaml'

root = Pathname.new('_site').expand_path
base = YAML.load_file('_config.yml').fetch('baseurl') + '/'
home = root.join('index.html')
abort 'FAIL  homepage missing' unless home.file?
html = home.read
abort 'FAIL  site identity' unless Nokogiri::HTML(html).at_css('h1')&.text&.include?('Minh')
files = root.glob('**/*').select(&:file?)
for file in files.select { |path| path.extname == '.html' }
  document = Nokogiri::HTML(file.read)
  document.css('[href], [src]').each do |element|
    value = element['href'] || element['src']
    next if value.empty? || value.start_with?('#', '//') || value.match?(/\A[a-z][a-z0-9+.-]*:/i)
    path = URI::DEFAULT_PARSER.unescape(value.split(/[?#]/).first)
    if path.start_with?('/')
      abort "FAIL  base path (#{file.relative_path_from(root)}: #{path})" unless path.start_with?(base)
      target = root.join(path.delete_prefix(base))
    else
      target = file.dirname.join(path)
    end
    target = target.join('index.html') if target.directory?
    abort "FAIL  missing target (#{file.relative_path_from(root)}: #{value})" unless target.file?
  end
end
abort 'FAIL  development files published' if files.any? { |path| path.relative_path_from(root).to_s.match?(/\A(?:ci|test|node_modules|vendor)\//) }
puts "  ok  identity and local links (#{files.count} files)"

wing = root.glob('projects/lightweight-wing{.html,/index.html}').first
abort 'FAIL  wing project missing' unless wing
project = Nokogiri::HTML(wing.read)
abort 'FAIL  MathJax loader missing' unless project.at_css('script#MathJax-script[src]')
text = project.at_css('body').text
abort 'FAIL  inline LaTeX missing' unless text.match?(/\\\(\s*F_.*?\\\)/m)
abort 'FAIL  display LaTeX missing' unless text.match?(/\\\[\s*\\frac.*?\\\]/m)
puts '  ok  inline and display LaTeX'

cv = YAML.load_file('_data/cv.yml').fetch('cv')
cv_text = Nokogiri::HTML(root.join('cv/index.html').read).text.gsub(/\s+/, ' ')
cv.fetch('sections').each_value do |entries|
  entries.each do |entry|
    %w[company institution name label summary details].each do |field|
      next unless entry.key?(field)
      expected = Nokogiri::HTML.fragment(entry.fetch(field)).text.gsub(/\s+/, ' ')
      abort "FAIL  CV entry missing (#{expected})" unless cv_text.include?(expected)
    end
  end
end
puts '  ok  CV entries rendered'

files.each do |path|
  next unless %w[.html .json .xml .txt].include?(path.extname)
  raw = path.read
  abort "FAIL  exposed email in #{path.basename}" if raw.match?(/mailto:|[\w.+-]+@princeton\.edu/i)
  next unless path.extname == '.html'
  page = Nokogiri::HTML5(raw)
  abort "FAIL  missing image sizing in #{path}" unless page.css('img').all? do |image|
    image['loading'] == 'lazy' && %w[width height].all? { |attr| image[attr].to_i.positive? }
  end
  equations = (page.at_css('article') || page.at_css('body')).text.match?(/\\[\[(]/)
  abort "FAIL  unexpected math configuration in #{path}" unless equations == !!page.at_css('#MathJax-script')
  scripts = page.css('script').reject { |script| script['type'] == 'application/ld+json' }
  abort "FAIL  script budget exceeded in #{path}" if scripts.size > (equations ? 3 : 1)
end
puts '  ok  contact privacy, images and script budgets'
